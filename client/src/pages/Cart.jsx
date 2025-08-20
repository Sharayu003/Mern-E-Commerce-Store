import { useCart } from '../context/CartContext.jsx'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { cart, remove, clear } = useCart()
  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0)
  return (
    <div>
      <h2>Cart</h2>
      {cart.length === 0 ? <p>Cart is empty.</p> : (
        <>
          {cart.map(i => (
            <div key={i._id} style={{ display: 'flex', gap: 12, alignItems: 'center', borderBottom: '1px solid #eee', padding: 8 }}>
              <strong style={{ flex: 1 }}>{i.name}</strong>
              <span>x{i.qty}</span>
              <span>₹{i.price}</span>
              <button onClick={() => remove(i._id)}>Remove</button>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
            <strong>Total: ₹{total}</strong>
            <div>
              <button onClick={clear} style={{ marginRight: 8 }}>Clear</button>
              <Link to="/checkout"><button>Checkout</button></Link>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
