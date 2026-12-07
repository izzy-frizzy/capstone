import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Login from './pages/login.jsx';
import './App.css'

function App() {

  return (
    <>
    <Navbar />
    <main className='container'>
      <Routes>
        <Route path="/login" element={<Login/>}/>
      </Routes>

    </main>
      
    </>
  )
}

export default App
