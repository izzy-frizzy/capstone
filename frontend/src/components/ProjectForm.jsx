import { useState } from 'react';

// Used for both creating and editing a project
export default function ProjectForm({ initial = {}, submitLabel, onSubmit, onCancel }) {
  
  const [name, setName] = useState(initial.name || '');
  const [description, setDescription] = useState(initial.description || '');

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await onSubmit({ name, description });
    } catch (err) {
      setError(err.message); // keep the form open so nothing typed is lost
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      {error && <p className="error" role="alert">{error}</p>}
      <label>
        Project name
        <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
      </label>
      <label>
        Description
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} maxLength={500} />
      </label>
      <div className="row">
        <button className="btn btn-primary">{submitLabel}</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}