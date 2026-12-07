import { useState } from "react";
import {Link, Navigate, useLocation, useNavigate, useNavigation} from 'react-router-dom'
import {useAuth} from '../context/authContext.jsx';

export default function Login(){
    const {user, login} =useAuth();
    const navigate= useNavigate();
    const location = useLocation();
    const[email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    //if the user is already logged in theres nothing to do here
if(user)return<Navigate to= "/" replace/>;

const handleSubmit = async (e) =>{
    e.preventDefault();
    await login(email, password);// if the login fails this throws, so the user stays on this page
    // Send the user back to the page they were trying to reach, or the dashboard
    navigate(location.state?.from?.pathname || '/', {replace: true});
    
    };
    return(
        <div className="auth-wrap">
            <form className="card form auth-card" on submit={handleSubmit}>
                <h1>Welcome back</h1>
                <label>
                    Email
                    <input type="email" value={email} onChange={(e) =>setEmail(e.target.value)} required autoComplete="email"/>
                </label>
                <label>
                    Password
                    <input type="password" value = {password} onChange={(e) => setPassword(e.target.value)} required autocomplete="current-password"/>
                </label>
                <button className="btn btn-primary"> Log in</button> 
                <p className="muted center">don't have a profile?<Link to="/register">Create and account</Link></p>
            </form>
        </div>
    );
}



