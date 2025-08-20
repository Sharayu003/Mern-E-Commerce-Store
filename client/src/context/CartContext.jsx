import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '[]') } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const add = (product, qty=1) => {
    setCart((prev) => {
      const idx = prev.findIndex(p => p._id === product._id)
      if (idx >= 0) {
        const copy = [...prev]
        copy[idx].qty += qty
        return copy
      }
      return [...prev, { ...product, qty }]
    })
  }
  const remove = (id) => setCart(prev => prev.filter(p => p._id !== id))
  const clear = () => setCart([])

  return (
    <CartContext.Provider value={{ cart, add, remove, clear }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
