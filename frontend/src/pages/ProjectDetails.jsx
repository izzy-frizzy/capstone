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
    

}