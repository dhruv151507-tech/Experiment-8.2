import React, { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import api from '../services/api'
import { saveAuth, isAuthed } from '../services/auth'

export default function Login() {
  const [email, setEmail] = useState('demo@site.com')
  const [password, setPassword] = useState('secret123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  if (isAuthed()) return <Navigate to="/dashboard" />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await api.post('/login', { email, password })
      saveAuth(data.token, data.user)
      navigate('/dashboard')
    } catch (err) {
      setError(err?.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={submit}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} type="email" />
        <label style={{marginTop:10}}>Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} type="password" />
        {error && <div className="error">{error}</div>}
        <div style={{marginTop:12}}>
          <button disabled={loading} type="submit">{loading ? 'Signing in…' : 'Sign in'}</button>
        </div>
      </form>
    </div>
  )
}
