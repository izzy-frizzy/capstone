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
    
    return (
        <form className='card form' onSubmit= {handleSubmit}>
            <label>
                Task title
                <input value={title} onChange={(e) =>setTitle(e.target.value)} required maxLength={120} />
            </label>
            <label>
                description
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} maxLength={1000} />
            </label>
            <label>
                Status
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
            </label>
            <div className='row'>
                <button className='btn btn-primary'>{submitLabel}</button>
                <button type='button' className='btn btn-ghost' onclick ={onCancel}>Cancel</button>
            </div>
        </form>
    );


}