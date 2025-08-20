import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token') || '')

  useEffect(() => {
    if (!token) return
    api('/api/auth/me', { token })
      .then((res) => setUser(res.user))
      .catch(() => { setToken(''); localStorage.removeItem('token') })
  }, [])

  const login = (t, u) => { setToken(t); localStorage.setItem('token', t); setUser(u) }
  const logout = () => { setToken(''); localStorage.removeItem('token'); setUser(null) }

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
