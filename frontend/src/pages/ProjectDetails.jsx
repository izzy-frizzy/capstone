import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../utils/api.js';
import ProjectForm from '../components/ProjectForm.jsx';
import TaskForm, { STATUSES } from '../components/TaskForm.jsx';
import TaskCard from '../components/TaskCard.jsx';

export default function ProjectDetails(){
    const { id } = useParams();
    const navigate = useNavigate();
    const[project, setProject] = useState(null);
    const[tasks, setTasks] = useState([]);
    const[editing, setEditing] = useState(false);
    const [addingTask, setAddingTask] = useState(false);
    const[error, setError] = useState('');

    useEffect(() =>{
        Promise.all([api(`/project/${id}`), api(`/projects/${id}/tasks`)])
        .then(([p,t]) => {setProject(p); setTasks(t);})
        .catch((err) => setError(err.message)); // if missing or server down
    }, [id]);

    const updateProject = async(data) => {
        setProject(await api(`/project/${id}`, {method:'PUT', body:data}));
        setEditing(false);
    };

    const deleteProject = async () => {
        if(!window.confirm('Delete this project and all of its tasks?'))return;
        try{
            await api(`/projects/${id}`, {method:'DELETE'});
            navigate('/');
        }catch(err){
            setError(err.message);
        }
    };
    const addTask = async(data)=>{
        const task = await api(`/project/${id}/tasks`, {method: 'POST', body:data});
        setTasks([...tasks,task]);
        setAddingTask(false);
    };

    const updateTask = async(taskId, data)=>{
        const update = await api(`/projects/${id}/tasks/${taskId}`, {method: 'PUT', body: data});
        setTasks(tasks.map((t) => (t._id === taskId ? update : t)));
    };

    const deleteTask = async(taskId)=> {
        await api(`/projects/${id}/tasks/${taskId}`, {method:'DELETE'});
        setTasks(tasks.filter((t) => t._id !== taskId));
    };

    if(!project && error){
        return(
            <section>
                <Link to="/" className='back'>back to all projects</Link>
                <p className='error' role='alert'>{error}</p>
            </section>
        );
    }
    if(!project) return null;

    return(
        <section>
            <Link to='/' className='back'>back to all projects</Link>

            {error && <p className='error' role='alert'>{error}</p>}
            {editing ? (
                <projectForm 
                initial={project} 
                submitLabel="save changes" 
                onsubmit={updateProject} 
                onCancel={() => setEditing(false)}/>
            ) :
            (
                <div className='page-head'>
                    <div>
                        <h1>{project.name}</h1>
                        <p className='muted'>{project.description || 'no description'}</p>
                    </div>
                    <div className='row'>
                        <button className='btn btn-ghost' onClick={()=> setEditing(true)}>Edit</button>
                        <button className='btn btn-danger' onClick={deleteProject}>Delete</button>
                    </div>
                </div>
            )}

            <div className='page-head'>
                <h2>Tasks</h2>
                {!addingTask && <button className='btn btn-primary' onClick={() => setAddingTask(true)}>Add Task</button>}
            </div>
            {addingTask && <TaskForm submitLabel="Add Task" onSubmit={addTask} onCancel={()=> setAddingTask(false)} /> }

                {tasks.length === 0  && !addingTask (
                    <div className='card empty'>
                        <p className='muted'>NO Tasks yet. Add one to get started</p>
                    </div>
                )}
                <div className='board'>
                    {STATUSES.map((status) =>{
                        const column = tasks.filter((t) => t.status == status);
                        return(
                            <div key={status} className={`column col-${status.replace(/\s/g, '').toLocaleLowerCase()}`}>
                                <h3>{status}
                                    <span className='count'>{column.length}</span>
                                </h3>
                                {column.map((t)=>(
                                    <TaskCard key={t._id} 
                                    task={t} 
                                    onUpdate={updateTask} 
                                    onDelete={deleteTask} />
                                ))}
                                </div>
                        );
                    })}
                </div>
        </section>
    )

}