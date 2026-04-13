import { Link, Navigate, Route, Routes } from 'react-router-dom'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import ProductDetail from './components/ProductDetail'
import ProductList from './components/ProductList'
import { useCart } from './context/CartContext'
import './App.css'

function Header() {
  const { itemCount } = useCart()

  return (
    <header className="app-header">
      <Link to="/" className="brand">
        Nova Market
      </Link>
      <nav className="main-nav">
        <Link to="/">Products</Link>
        <Link to="/cart">Cart ({itemCount})</Link>
        <Link to="/checkout">Checkout</Link>
      </nav>
    </header>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
