import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/login.jsx';
import Register from './pages/register.jsx'
import Dashboard from './pages/Dashboard.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import './App.css'

function App() {

  return (
    <>
    <Navbar />
    <main className='container'>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects/:id" element={<ProjectDetails/>}/>
            </Route>
        <Route path= "*" element={<Navigate to="/" replace />}/>
      </Routes>

    </main>
      
    </>
  );
}

export default App
