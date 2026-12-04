import React, { useState } from 'react';

export default function TaskForm({ task, onSave, onCancel, busy }) {
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [priority, setPriority] = useState(task?.priority ?? 'medium');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError('Enter a title before saving.');
      return;
    }
    setError('');
    const saved = await onSave({ title: title.trim(), description: description.trim(), priority });
    if (saved && !task) {
      setTitle('');
      setDescription('');
      setPriority('medium');
    }
  }

  return (
    <form className="panel task-form" onSubmit={handleSubmit}>
      <h2>{task ? 'Edit task' : 'New task'}</h2>
      <p className="muted">{task ? 'Update the details below.' : 'Capture what needs to get done.'}</p>
      <label htmlFor="title">Title</label>
      <input id="title" value={title} onChange={e => setTitle(e.target.value)}
        placeholder="e.g. Review project requirements" required disabled={busy} />
      <label htmlFor="description">Description</label>
      <textarea id="description" rows={4} value={description}
        onChange={e => setDescription(e.target.value)} placeholder="Add details (optional)" disabled={busy} />
      <label htmlFor="priority">Priority</label>
      <select id="priority" value={priority} onChange={e => setPriority(e.target.value)} disabled={busy}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="actions">
        <button className="primary" disabled={busy} type="submit">
          {busy ? 'Saving / working…' : task ? 'Save changes' : 'Add task'}
        </button>
        {task && <button type="button" onClick={onCancel} disabled={busy}>Cancel</button>}
      </div>
    </form>
  );
}
