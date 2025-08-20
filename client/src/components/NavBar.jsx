import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function NavBar() {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  return (
    <nav style={{ padding: 12, borderBottom: '1px solid #ddd', display: 'flex', gap: 12 }}>
      <Link to="/">Store</Link>
      <Link to="/cart">Cart ({cart.reduce((n, i) => n + i.qty, 0)})</Link>
      <div style={{ marginLeft: 'auto' }}>
        {user ? (
          <>
            <span style={{ marginRight: 12 }}>Hi, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <span> | </span>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
