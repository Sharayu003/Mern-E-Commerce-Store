import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../api'

export default function Checkout() {
  const { cart, clear } = useCart()
  const { token } = useAuth()
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const placeOrder = async () => {
    try {
      const items = cart.map(i => ({ productId: i._id, qty: i.qty }))
      const order = await api('/api/orders', { method: 'POST', body: { items }, token })
      setMsg('Order placed! ID: ' + order._id)
      clear()
    } catch (e) {
      setErr(e.message)
    }
  }

  if (cart.length === 0) return <p>Your cart is empty.</p>

  return (
    <div>
      <h2>Checkout</h2>
      {err && <p style={{ color: 'red' }}>{err}</p>}
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      <p>Items: {cart.length}</p>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  )
}
