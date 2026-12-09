import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';
import ProjectForm from '../components/ProjectForm.jsx';

export default function Dashboard() {
  
  const [projects, setProjects] = useState(null); // null until the list arrives, so nothing flashes on screen
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/projects').then(setProjects).catch((err) => setError(err.message));
  }, []);

  const createProject = async (data) => {
    const project = await api('/projects', { method: 'POST', body: data });
    setProjects([project, ...(projects || [])]);
    setCreating(false);
  };

  return (
    <section>
      <div className="page-head">
        <h1>Your projects</h1>
        {!creating && <button className="btn btn-primary" onClick={() => setCreating(true)}>New project</button>}
      </div>

      {error && <p className="error" role="alert">{error}</p>}

      {creating && <ProjectForm submitLabel="Create project" onSubmit={createProject} onCancel={() => setCreating(false)} />}

      {projects?.length === 0 && (
        <div className="card empty">
          <h3>No projects yet</h3>
          <p className="muted">Create your first project to start tracking tasks.</p>
        </div>
      )}

      <div className="grid">
        {projects?.map((p) => (
          <Link key={p._id} to={`/projects/${p._id}`} className="card project-card">
            <h3>{p.name}</h3>
            <p className="muted">{p.description || 'No description'}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}