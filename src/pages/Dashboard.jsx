import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user)

  function handleLogout() {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard (Private)</h2>
      <p>Welcome {user?.name || 'user'} — this is protected content.</p>
      <button onClick={handleLogout}>Sign out</button>
    </div>
  )
}
