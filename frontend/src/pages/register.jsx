import {useState} from 'react';
import {Link, Navigate, useNavigate} from 'react-router-dom';
import {useAuth} from '../context/authContext.jsx';

export default function Register(){
    const {user, register} = useAuth();
    const navigate = useNavigate;
    const[name, setName] = useState('');
    const[email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    if(user) return<Navigate to="/" replace />

    const handelSubmit = async (e) => {
        e.preventDefault();
        await register (name, email, password);
        navigate('/', {replace:true});
    };
    return(
        <div className='auth-wrap'>
            <form className='card form auth-card' on onSubmit={handelSubmit}>
                <h1>create your account</h1>
                <label>
                    Name
                    <input value={name} onChange={(e)=> setName(e.target.value)} required maxLength={60} autocomplete="name"/>
                </label>
                <label>
                    Email
                    <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} required autocomplete="email" />
                </label>
                <label>
                    Password
                    <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autocomplete="new password"/>
                    <small className='muted'>AT least 8 characters</small>
                </label>
                <button className='btn btn-primary'>Create account</button>
                <p className='muted center'>Already have an account? <Link to="/login">Log in</Link></p>
            </form>
        </div>
    )
}