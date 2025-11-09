import React from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import { getUser, logout } from './services/auth.js'

export default function App() {
  const navigate = useNavigate()
  const user = getUser()

  const onLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="container">
      <nav className="card row">
        <div>
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <div className="row">
          {user ? <><span className="badge">{user.name}</span><button onClick={onLogout}>Logout</button></> : <Link to="/login">Login</Link>}
        </div>
      </nav>

      <div className="card">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <RequireAuth>
              <Dashboard />
            </RequireAuth>
          } />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  )
}
