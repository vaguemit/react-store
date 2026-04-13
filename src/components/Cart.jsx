import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/currency'

function Cart() {
  const { items, subtotal, removeFromCart, updateQuantity } = useCart()

  if (items.length === 0) {
    return (
      <section>
        <h1 className="page-title">Your Cart</h1>
        <p className="status-message">Your cart is empty.</p>
        <Link to="/" className="secondary-link">
          Explore Products
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="page-title">Your Cart</h1>
      <div className="cart-list">
        {items.map((item) => (
          <article key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-image" />
            <div className="cart-item-content">
              <h2 className="cart-item-title">{item.title}</h2>
              <p>{formatCurrency(item.price)}</p>
              <div className="quantity-control">
                <button
                  type="button"
                  className="quantity-button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  className="quantity-button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="cart-item-summary">
              <p>{formatCurrency(item.price * item.quantity)}</p>
              <button
                type="button"
                className="text-button"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="cart-footer">
        <p className="cart-total">Subtotal: {formatCurrency(subtotal)}</p>
        <Link to="/checkout" className="primary-button">
          Proceed to Checkout
        </Link>
      </div>
    </section>
  )
}

export default Cart
