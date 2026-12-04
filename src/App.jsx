import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { products } from './products'
import Catalog from './Catalog'
import Cart from './components/Cart'
import Notification from './components/Notification'
import header from './Header.module.css'

const cartKey = 'fieldwork-cart'

function readCart() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(cartKey))
    return Object.fromEntries(products.flatMap(({ id }) =>
      Number.isSafeInteger(saved?.[id]) && saved[id] > 0 ? [[id, saved[id]]] : []))
  } catch {
    return {}
  }
}

export default function App() {
  const [cart, setCart] = useState(readCart)
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = pathname.replace(/\/$/, '') === '/cart' ? 'Your cart | Fieldwork Coffee' : 'Fieldwork Coffee | Shop coffee'
    window.scrollTo(0, 0)
  }, [pathname])
  useEffect(() => {
    sessionStorage.setItem(cartKey, JSON.stringify(cart))
  }, [cart])
  const [notice, setNotice] = useState(null)
  const serial = useRef(0)
  const dismiss = useCallback(() => setNotice(null), [])
  const notify = message => setNotice({ id: ++serial.current, message })
  const items = products.filter(product => cart[product.id]).map(product => ({ product, quantity: cart[product.id] }))
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0)

  function add(product, quantity) {
    setCart(previous => ({ ...previous, [product.id]: (previous[product.id] ?? 0) + quantity }))
    notify(`Added ${quantity} × ${product.name} to your cart.`)
  }

  function remove(product) {
    setCart(previous => {
      const next = { ...previous }
      delete next[product.id]
      return next
    })
  }

  function checkout() {
    setCart({})
    notify('Demo checkout complete.')
  }

  return (
    <>
      <header className={header.header}><div className={`container ${header.masthead}`}><Link to="/"><strong>Fieldwork<span> Coffee</span></strong></Link><Link to="/cart">Cart ({count})</Link></div></header>
      <main className="container">
        <Routes>
            <Route path="/" element={<Catalog onAdd={add} />} />
            <Route path="/cart" element={<Cart items={items} count={count} total={total}
              onChange={(id, value) => setCart(previous => ({ ...previous, [id]: value }))}
              onRemove={remove} onCheckout={checkout} />} />
        </Routes>
      </main>
      <Notification notice={notice} onDismiss={dismiss} />
    </>
  )
}
