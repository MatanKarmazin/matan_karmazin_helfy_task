import { useEffect, useState } from 'react';
import TaskList from '../components/TaskList.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskFilter from '../components/TaskFilter.jsx';
import { tasksApi } from '../services/tasksApi.js';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    tasksApi.list(controller.signal).then(data => {
      if (controller.signal.aborted) return;

      setTasks(data);
      setLoaded(true);
    }).catch(err => {
      if (!controller.signal.aborted) setError(err.message);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });

    return () => controller.abort();
  }, [loadAttempt]);

  function retryLoading() {
    setLoading(true);
    setError('');
    setLoadAttempt(previous => previous + 1);
  }

  async function perform(operation) {
    setBusy(true);
    setError('');

    try {
      await operation();
      return true;
    } catch (err) {
      setError(err.message || 'Something went wrong');
      return false;
    } finally {
      setBusy(false);
    }
  }

  function saveTask(input) {
    return perform(async () => {
      if (editing) {
        const updated = await tasksApi.update(editing.id, input);

        setTasks(previous =>
          previous.map(task => task.id === updated.id ? updated : task)
        );

        setEditing(null);
      } else {
        const created = await tasksApi.create(input);

        setTasks(previous => [...previous, created]);
        setFilter('all');
      }
    });
  }

  function toggleTask(task) {
    return perform(async () => {
      const updated = await tasksApi.toggle(task.id);

      setTasks(previous =>
        previous.map(item => item.id === updated.id ? updated : item)
      );
    });
  }

  function deleteTask(task) {
    if (!window.confirm(`Delete “${task.title}”?`)) return;

    return perform(async () => {
      await tasksApi.remove(task.id);

      setTasks(previous =>
        previous.filter(item => item.id !== task.id)
      );

      if (editing?.id === task.id) setEditing(null);
    });
  }

  const visible = tasks.filter(task =>
    filter === 'all' ||
    (filter === 'completed' ? task.completed : !task.completed)
  );

  const completed = tasks.filter(task => task.completed).length;

  return (
    <main className="app-shell">
      <header className="app-header">
        <span className="eyebrow">WORKSPACE / TASKS</span>
        <h1>Task Manager</h1>
        <p className="muted">A little progress every day.</p>
      </header>

      <section className="stats" aria-label="Task summary">
        {[
          ['Total tasks', tasks.length],
          ['Completed', completed],
          ['Pending', tasks.length - completed]
        ].map(([label, number]) => (
          <div className="panel stat" key={label}>
            <span className="muted">{label}</span>
            <strong>{number}</strong>
          </div>
        ))}
      </section>

      {error && (
        <div className="error" role="alert">
          {error}

          {!loaded ? (
            <button onClick={retryLoading} disabled={loading}>
              Retry
            </button>
          ) : (
            <button onClick={() => setError('')}>
              Dismiss
            </button>
          )}
        </div>
      )}

      <div className="workspace">
        <TaskForm
          key={editing?.id ?? 'new'}
          task={editing}
          onSave={saveTask}
          onCancel={() => setEditing(null)}
          busy={busy || loading || !loaded}
        />

        <div className="task-area">
          <TaskFilter
            value={filter}
            onChange={setFilter}
          />

          {loading ? (
            <div className="panel empty" role="status">
              Loading tasks…
            </div>
          ) : !loaded ? (
            <div className="panel empty">
              Unable to load tasks. Retry above.
            </div>
          ) : (
            <TaskList
              tasks={visible}
              busy={busy}
              onEdit={setEditing}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
        </div>
      </div>

      <footer>
        Tasks are stored in memory and reset when the server restarts.
      </footer>
    </main>
  );
}