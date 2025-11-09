import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import api, { setTokenFromStorage } from '../services/api'
import { isAuthed } from '../services/auth'

export default function RequireAuth({ children }) {
  const [ok, setOk] = useState(null) // null = checking

  useEffect(() => {
    // client-side check first
    if (!isAuthed()) return setOk(false)
    // server verify
    setTokenFromStorage()
    api.get('/auth/me').then(() => setOk(true)).catch(() => setOk(false))
  }, [])

  if (ok === null) return <div>Checking authentication…</div>
  if (!ok) return <Navigate to="/login" replace />
  return children
}
