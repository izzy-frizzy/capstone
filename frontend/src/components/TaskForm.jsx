import { useState } from 'react';

export const STATUSES = ['To Do', 'In Progress', 'Done'];

// Used for both adding and editing a task
export default function TaskForm({ initial = {}, submitLabel, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initial.title || '');
  const [description, setDescription] = useState(initial.description || '');
  const [status, setStatus] = useState(initial.status || 'To Do');

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onSubmit({ title, description, status });
    } catch (err) {
      setError(err.message); // keep the form open so nothing typed is lost
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      {error && <p className="error" role="alert">{error}</p>}
      <label>
        Task title
        <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={120} />
      </label>
      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} maxLength={1000} />
      </label>
      <label>
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <div className="row">
        <button className="btn btn-primary">{submitLabel}</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}