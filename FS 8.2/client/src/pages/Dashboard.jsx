import React, { useEffect, useState } from 'react'
import api, { setTokenFromStorage } from '../services/api'
import { getUser } from '../services/auth'

export default function Dashboard() {
  const [notes, setNotes] = useState([])
  const [error, setError] = useState('')
  const me = getUser()

  useEffect(() => {
    setTokenFromStorage()
    api.get('/notes')
      .then(res => setNotes(res.data))
      .catch(err => setError(err?.response?.data?.error || 'Failed to load notes'))
  }, [])

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Hello, <strong>{me?.name}</strong>!</p>
      <h2>Your Notes (Protected)</h2>
      {error && <div className="error">{error}</div>}
      <table>
        <thead><tr><th>ID</th><th>Text</th><th>Owner</th></tr></thead>
        <tbody>
          {notes.map(n => (<tr key={n.id}><td>{n.id}</td><td>{n.text}</td><td>{n.owner}</td></tr>))}
        </tbody>
      </table>
    </div>
  )
}
