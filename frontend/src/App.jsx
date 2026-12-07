import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Login from './pages/login.jsx';
import Register from './pages/register.jsx'
import './App.css'

function App() {

  return (
    <>
    <Navbar />
    <main className='container'>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>

    </main>
      
    </>
  )
}

export default App
