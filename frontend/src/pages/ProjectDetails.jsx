import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../utils/api';
import ProjectForm from '../components/ProjectForm.jsx';
import TaskForm, { STATUSES } from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(false);
  const [addingTask, setAddingTask] = useState(false);
  const [error, setError] = useState(''); // load failures and delete failures

  useEffect(() => {
    Promise.all([api(`/projects/${id}`), api(`/projects/${id}/tasks`)])
      .then(([p, t]) => { setProject(p); setTasks(t); })
      .catch((err) => setError(err.message)); // missing, not yours, or server down
  }, [id]);

  const updateProject = async (data) => {
    setProject(await api(`/projects/${id}`, { method: 'PUT', body: data }));
    setEditing(false);
  };

  const deleteProject = async () => {
    if (!window.confirm('Delete this project and all of its tasks?')) return;
    try {
      await api(`/projects/${id}`, { method: 'DELETE' });
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  const addTask = async (data) => {
    const task = await api(`/projects/${id}/tasks`, { method: 'POST', body: data });
    setTasks([...tasks, task]);
    setAddingTask(false);
  };

  const updateTask = async (taskId, data) => {
    const updated = await api(`/projects/${id}/tasks/${taskId}`, { method: 'PUT', body: data });
    setTasks(tasks.map((t) => (t._id === taskId ? updated : t)));
  };

  const deleteTask = async (taskId) => {
    await api(`/projects/${id}/tasks/${taskId}`, { method: 'DELETE' });
    setTasks(tasks.filter((t) => t._id !== taskId));
  };

  // Project couldn't be loaded: say why and offer a way out
  if (!project && error) {
    return (
      <section>
        <Link to="/" className="back">← All projects</Link>
        <p className="error" role="alert">{error}</p>
      </section>
    );
  }
  if (!project) return null; // render nothing until the project arrives

  return (
    <section>
      <Link to="/" className="back">← All projects</Link>

      {error && <p className="error" role="alert">{error}</p>}

      {editing ? (
        <ProjectForm initial={project} submitLabel="Save changes" onSubmit={updateProject} onCancel={() => setEditing(false)} />
      ) : (
        <div className="page-head">
          <div>
            <h1>{project.name}</h1>
            <p className="muted">{project.description || 'No description'}</p>
          </div>
          <div className="row">
            <button className="btn btn-ghost" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn btn-danger" onClick={deleteProject}>Delete</button>
          </div>
        </div>
      )}

      <div className="page-head">
        <h2>Tasks</h2>
        {!addingTask && <button className="btn btn-primary" onClick={() => setAddingTask(true)}>Add task</button>}
      </div>
      {addingTask && <TaskForm submitLabel="Add task" onSubmit={addTask} onCancel={() => setAddingTask(false)} />}

      {tasks.length === 0 && !addingTask && (
        <div className="card empty"><p className="muted">No tasks yet. Add one to get this project moving.</p></div>
      )}

      <div className="board">
        {STATUSES.map((status) => {
          const column = tasks.filter((t) => t.status === status);
          return (
            <div key={status} className={`column col-${status.replace(/\s/g, '').toLowerCase()}`}>
              <h3>{status} <span className="count">{column.length}</span></h3>
              {column.map((t) => (
                <TaskCard key={t._id} task={t} onUpdate={updateTask} onDelete={deleteTask} />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}