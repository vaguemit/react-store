import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchProducts } from '../api/products'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/currency'

function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { addToCart } = useCart()

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true)
        setError('')

        const data = await fetchProducts()
        setProducts(data)
      } catch {
        setError('Unable to load products right now. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  if (loading) {
    return <p className="status-message">Loading products...</p>
  }

  if (error) {
    return <p className="status-message error-message">{error}</p>
  }

  return (
    <section>
      <h1 className="page-title">Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <Link to={`/product/${product.id}`} className="product-link">
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
              />
              <h2 className="product-title">{product.title}</h2>
            </Link>
            <p className="product-price">{formatCurrency(product.price)}</p>
            <button
              type="button"
              className="primary-button"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProductList
