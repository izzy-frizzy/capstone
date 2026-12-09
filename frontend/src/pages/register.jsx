import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext.jsx';

export default function Register() {
  
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Already logged in: nothing to do here
  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password); // creates the account and logs the user in
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.message); // e.g. "That email is already registered"
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card form auth-card" onSubmit={handleSubmit}>
        <h1>Create your account</h1>
        {error && <p className="error" role="alert">{error}</p>}
        <label>
          Name
          <input value={name} onChange={(e) => setName(e.target.value)} required maxLength={60} autoComplete="name" />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" />
          <small className="muted">At least 8 characters</small>
        </label>
        <button className="btn btn-primary">Create account</button>
        <p className="muted center">Already have an account? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}