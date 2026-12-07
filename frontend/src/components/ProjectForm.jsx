import { useState } from 'react';

export default function ProjectForm ({initial = {}, submitLabel, onSubmit, onCancel}){
    const [name, setName] = useState(initial.name || '');
    const [description, setDescription] = useState(initial.description || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({name,description});
    };

    return(
    <form className='card form' onSubmit={handleSubmit}>
        <label>
            Project Name
            <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={100}/>
        </label>
        <label>
            Description
            <textarea value={description} onChange={(e) =>setDescription(e)} row = {3} maxLength={500} />
        </label>
        <div className='row'>
            <button className='btn btn-primary'>{submitLabel}</button>
            <button type= "button className = "btn btn-ghost onClick = {onCancel}>Cancel</button>
        </div>
    </form>
    );
}

