import React from 'react';

export default function TaskItem({ task, onEdit, onDelete, onToggle, busy }) {
  return (
    <article className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <div className="task-meta">
        <span className={`priority ${task.priority}`}>{task.priority} priority</span>
        <span className="status">{task.completed ? 'Completed' : 'Pending'}</span>
      </div>
      <h3>{task.title}</h3>
      <p className="description">{task.description || 'No description provided.'}</p>
      <time dateTime={task.createdAt}>Created {new Date(task.createdAt).toLocaleDateString()}</time>
      <div className="actions task-actions">
        <button className="primary" disabled={busy} onClick={() => onToggle(task)}>
          {task.completed ? 'Mark pending' : 'Mark complete'}
        </button>
        <button disabled={busy} onClick={() => onEdit(task)}>Edit</button>
        <button className="danger" disabled={busy} onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
