import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext.jsx';

export default function Login() {
  
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Already logged in: nothing to do here
  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      // Send the user back to the page they were trying to reach, or the dashboard
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(err.message); // e.g. "Invalid email or password"
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card form auth-card" onSubmit={handleSubmit}>
        <h1>Welcome back</h1>
        {error && <p className="error" role="alert">{error}</p>}
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
        </label>
        <button className="btn btn-primary">Log in</button>
        <p className="muted center">New here? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}