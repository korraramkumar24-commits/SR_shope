import { Minus, Plus, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const [size, setSize] = useState(product.sizes[0])
  const [color, setColor] = useState(product.colors[0])
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()
  const featured = product.name.includes('Hoodie') || product.name.includes('Denim Jeans')
  const swatches = { Black:'#111', White:'#f3f3ed', Blue:'#2563eb', Red:'#ef4444', 'Sky Blue':'#8dc9e8', Grey:'#747474', 'Dark Blue':'#17365c', 'Light Blue':'#84a9c8', Beige:'#cbb99a', 'Navy Blue':'#172b4d', Maroon:'#741f36', Green:'#315c42', Navy:'#172b4d', Brown:'#6b4c3b', Khaki:'#a8956d' }
  return <article className="group overflow-hidden rounded-2xl border border-[#e1e4e8] bg-white text-[#1A2A4A] shadow-lg shadow-[#1A2A4A]/10 transition hover:-translate-y-1 hover:border-[#1A2A4A]">
    <div className="relative aspect-square overflow-hidden bg-[#eee]"><img src={product.image} alt={product.name} loading="lazy" onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = '/assets/hero-photo.png' }} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-3 top-3 rounded-full bg-[#1A2A4A]/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-white">{product.category}</span>{featured && <span className="absolute right-3 top-3 rounded-full bg-[#FF6B00] px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-white">New Collection</span>}</div>
    <div className="p-4 sm:p-5"><div className="flex items-start justify-between gap-2"><h3 className="font-display text-lg leading-none tracking-wide sm:text-xl">{product.name}</h3><p className="whitespace-nowrap text-sm font-bold text-[#FF6B00]">₹{product.price.toLocaleString('en-IN')}</p></div>
      <div className="mt-5"><p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-black/45">Select size</p><div className="flex flex-wrap gap-1.5">{product.sizes.map(item => <button key={item} onClick={() => setSize(item)} className={`min-w-8 rounded-md border px-2 py-1 text-xs ${size === item ? 'border-[#FF6B00] bg-[#FF6B00] text-black' : 'border-black/15 text-black/70 hover:border-black/50'}`}>{item}</button>)}</div></div>
      <div className="mt-4 flex items-center justify-between gap-2"><div><p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-black/45">Colour: <span className="text-black/75">{color}</span></p><div className="flex gap-2">{product.colors.map(item => <button key={item} aria-label={item} onClick={() => setColor(item)} className={`h-5 w-5 rounded-full border-2 ${color === item ? 'border-[#FF6B00] ring-2 ring-[#FF6B00]/25' : 'border-black/25'}`} style={{ backgroundColor: swatches[item] || '#999' }} />)}</div></div><div className="flex items-center gap-1 rounded-lg border border-black/15 p-1"><button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))} className="p-1 text-black/60 hover:text-black"><Minus size={13} /></button><span className="w-4 text-center text-xs">{qty}</span><button aria-label="Increase quantity" onClick={() => setQty(qty + 1)} className="p-1 text-black/60 hover:text-black"><Plus size={13} /></button></div></div>
      <button onClick={() => { for (let i = 0; i < qty; i++) addToCart(product, size, color) }} className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A2A4A] py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#FF6B00]"><ShoppingBag size={15} /> Add to cart</button>
    </div>
  </article>
}
