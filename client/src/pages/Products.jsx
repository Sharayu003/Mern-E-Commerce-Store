import { useEffect, useState } from 'react'
import { api } from '../api'
import { useCart } from '../context/CartContext.jsx'

export default function Products() {
  const [items, setItems] = useState([])
  const [q, setQ] = useState('')
  const [err, setErr] = useState('')
  const { add } = useCart()

  useEffect(() => {
    api('/api/products' + (q ? `?q=${encodeURIComponent(q)}` : ''))
      .then(setItems)
      .catch((e) => setErr(e.message))
  }, [q])

  return (
    <div>
      <h2>Products</h2>
      <input placeholder="Search..." value={q} onChange={(e)=>setQ(e.target.value)} style={{ padding: 8, marginBottom: 12, width: '100%' }} />
      {err && <p style={{ color: 'red' }}>{err}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
        {items.map(p => (
          <div key={p._id} style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
            {p.image && <img src={p.image} alt={p.name} style={{ width: '100%', height: 140, objectFit: 'cover' }} />}
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <button onClick={() => add(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}
