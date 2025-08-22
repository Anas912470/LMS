import React from 'react'
import { useAuth } from '../../auth'

export default function Appbar() {
  const { user, logout } = useAuth()
  return (
    <div style={{ position: 'fixed', left: 0, top: 0, right: 0, height: 56, background: '#1976d2', color: 'white', display: 'flex', alignItems: 'center', padding: '0 16px', zIndex: 1000 }}>
      <strong style={{ flex: 1 }}>LMS Dashboard</strong>
      {user && <button className="btn btn-sm btn-light" onClick={logout}>Logout</button>}
    </div>
  )
}
