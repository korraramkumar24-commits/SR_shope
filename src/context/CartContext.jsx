import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const addToCart = (product, size, color) => setItems(current => {
    const key = `${product.id}-${size}-${color}`
    const existing = current.find(item => item.key === key)
    if (existing) return current.map(item => item.key === key ? { ...item, quantity: item.quantity + 1 } : item)
    return [...current, { ...product, key, size, color, quantity: 1 }]
  })
  const updateQuantity = (key, amount) => setItems(current => current.map(item => item.key === key ? { ...item, quantity: item.quantity + amount } : item).filter(item => item.quantity > 0))
  const value = useMemo(() => ({ items, addToCart, updateQuantity, itemCount: items.reduce((sum, item) => sum + item.quantity, 0), total: items.reduce((sum, item) => sum + item.price * item.quantity, 0) }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
