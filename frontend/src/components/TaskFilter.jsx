import React from 'react';

const options = [['all', 'All'], ['completed', 'Completed'], ['pending', 'Pending']];

export default function TaskFilter({ value, onChange }) {
  return (
    <div className="filter" role="group" aria-label="Filter tasks">
      {options.map(([id, label]) => (
        <button key={id} type="button" aria-pressed={value === id}
          className={value === id ? 'selected' : ''} onClick={() => onChange(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}
