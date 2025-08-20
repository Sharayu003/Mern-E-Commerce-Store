import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import NavBar from './components/NavBar.jsx'
import { useAuth } from './context/AuthContext.jsx'

export default function App() {
  const { user } = useAuth()
  return (
    <div>
      <NavBar />
      <div style={{ maxWidth: 920, margin: '0 auto', padding: 16 }}>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={user ? <Checkout /> : <Navigate to="/login" />} />
          <Route path="*" element={<div>Not Found. <Link to="/">Go Home</Link></div>} />
        </Routes>
      </div>
    </div>
  )
}
