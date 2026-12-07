import { useState } from 'react';

export const STATUSES = ['To Do', 'In Progress', 'Done'];

export default function TaskForm({ initial = {}, submitLabel, onSubmit, onCancel }){
    const [title, setTitle] = useState(initial.title || '');
    const [description, setDescription] = useState(initial.description || '');
    const [status, setStatus] = useState(initial.status || 'To Do');

    const handleSubmit = (e) =>{
        e.preventDefault();
        onSubmit({title,description,status});
    };
    


}