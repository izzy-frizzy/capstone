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
    const[task, setTask] = useState([]);
    const[editing, setEditing] = useState(false);
    const [addingTask, setAddingTask] = useState(false);
    const[error, setError] = useState('');
}