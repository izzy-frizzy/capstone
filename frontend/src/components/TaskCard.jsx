import { useState } from 'react';
import TaskForm, { STATUSES } from './TaskForm.jsx';

export default function TaskCard({ task, onUpdate, onDelete }) {
  
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  // Run a status change or delete and show any failure on this card
  const run = async (action) => {
    setError('');
    try {
      await action();
    } catch (err) {
      setError(err.message);
    }
  };

  if (editing) {
    return (
      <TaskForm
        initial={task}
        submitLabel="Save task"
        onSubmit={async (data) => { await onUpdate(task._id, data); setEditing(false); }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <article className="card task">
      <h4>{task.title}</h4>
      {task.description && <p className="muted">{task.description}</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <div className="row task-actions">
        <select
          aria-label={`Status for ${task.title}`}
          value={task.status}
          onChange={(e) => run(() => onUpdate(task._id, { status: e.target.value }))}
        >
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-ghost" onClick={() => setEditing(true)}>Edit</button>
        <button className="btn btn-danger" onClick={() => window.confirm(`Delete "${task.title}"?`) && run(() => onDelete(task._id))}>
          Delete
        </button>
      </div>
    </article>
  );
}