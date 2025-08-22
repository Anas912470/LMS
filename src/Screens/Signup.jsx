import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { Link, useNavigate } from 'react-router-dom'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h3>Sign up</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <input className="form-control mb-2" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        {error && <div className="alert alert-danger">{error}</div>}
        <button className="btn btn-primary w-100">Create account</button>
      </form>
      <p className="mt-3">Already have account? <Link to="/login">Login</Link></p>
    </div>
  )
}
