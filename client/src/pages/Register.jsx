import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const res = await api('/api/auth/register', { method: 'POST', body: { name, email, password } })
      login(res.token, res.user)
      navigate('/')
    } catch (e) {
      setErr(e.message)
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin: '32px auto' }}>
      <h2>Register</h2>
      {err && <p style={{ color: 'red' }}>{err}</p>}
      <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} required style={{ width: '100%', padding: 8, marginBottom: 8 }} />
      <input placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required style={{ width: '100%', padding: 8, marginBottom: 8 }} />
      <input placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required style={{ width: '100%', padding: 8, marginBottom: 8 }} />
      <button type="submit">Create account</button>
    </form>
  )
}
