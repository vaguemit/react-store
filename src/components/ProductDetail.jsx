import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchProductById } from '../api/products'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/currency'

function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true)
        setError('')

        const data = await fetchProductById(id)
        setProduct(data)
      } catch {
        setError('Unable to load this product right now. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  if (loading) {
    return <p className="status-message">Loading product details...</p>
  }

  if (error) {
    return <p className="status-message error-message">{error}</p>
  }

  if (!product) {
    return <p className="status-message">Product not found.</p>
  }

  return (
    <section className="detail-layout">
      <img src={product.image} alt={product.title} className="detail-image" />
      <div>
        <h1 className="page-title">{product.title}</h1>
        <p className="product-price">{formatCurrency(product.price)}</p>
        <p className="detail-description">{product.description}</p>
        <div className="detail-actions">
          <button
            type="button"
            className="primary-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <Link to="/" className="secondary-link">
            Back to Products
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductDetail
