import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/currency'

const initialFormValues = {
  fullName: '',
  email: '',
  address: '',
}

function Checkout() {
  const { items, subtotal, clearCart } = useCart()
  const [formValues, setFormValues] = useState(initialFormValues)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <section>
        <h1 className="page-title">Order confirmed</h1>
        <p className="status-message">Thanks! Your order is on the way.</p>
        <Link to="/" className="secondary-link">
          Continue Shopping
        </Link>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section>
        <h1 className="page-title">Checkout</h1>
        <p className="status-message">Your cart is empty.</p>
        <Link to="/" className="secondary-link">
          Browse Products
        </Link>
      </section>
    )
  }

  return (
    <section className="checkout-layout">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h1 className="page-title">Checkout</h1>
        <label>
          Full Name
          <input
            required
            type="text"
            name="fullName"
            value={formValues.fullName}
            onChange={handleChange}
          />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleChange}
          />
        </label>
        <label>
          Address
          <textarea
            required
            rows="4"
            name="address"
            value={formValues.address}
            onChange={handleChange}
          />
        </label>
        <button type="submit" className="primary-button">
          Place Order
        </button>
      </form>

      <aside className="checkout-summary">
        <h2>Order Summary</h2>
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <span>{item.title}</span>
              <span>
                {item.quantity} x {formatCurrency(item.price)}
              </span>
            </li>
          ))}
        </ul>
        <p className="cart-total">Total: {formatCurrency(subtotal)}</p>
      </aside>
    </section>
  )
}

export default Checkout
