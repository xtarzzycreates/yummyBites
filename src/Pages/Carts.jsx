import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import { useShop } from '../Mycomponents/ShopContext.jsx'
import './Home.css'

const DELIVERY_FEE = 2000

function formatPrice(amount) {
  return `₦${amount.toLocaleString('en-NG')}`
}

function getPrice(item) {
  return Number(item.price.replace(/[^\d]/g, ''))
}

function Carts() {
  const { cartItems, setCartQuantity, removeFromCart } = useShop()
  const { state } = useLocation()
  const [fulfillmentMethod, setFulfillmentMethod] = useState(
    state?.fulfillmentMethod === 'pickup' ? 'pickup' : 'delivery',
  )
  const subtotal = cartItems.reduce((total, item) => total + getPrice(item) * item.quantity, 0)
  const deliveryFee = fulfillmentMethod === 'delivery' ? DELIVERY_FEE : 0
  const orderTotal = subtotal + deliveryFee

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <section className="shop-page page-container" aria-labelledby="cart-title">
          <div className="home-section-heading">
            <div>
              <p className="home-eyebrow">Ready when you are</p>
              <h1 id="cart-title">Your cart</h1>
            </div>
            <p>{cartItems.reduce((count, item) => count + item.quantity, 0)} items in your cart</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="shop-empty-state">
              <span aria-hidden="true">🛒</span>
              <h2>Your cart is waiting</h2>
              <p>Pick something delicious from the food or drinks menu.</p>
              <Link className="home-hero__button" to="/menu">Browse menu</Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cartItems.map((item) => (
                  <article className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.imageAlt} />
                    <div className="cart-item__details">
                      <h2>{item.name}</h2>
                      <p>{item.description}</p>
                      <strong>{item.price}</strong>
                    </div>
                    <div className="cart-item__actions">
                      <div className="cart-quantity" aria-label={`${item.name} quantity`}>
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name} quantity`}
                          onClick={() => setCartQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name} quantity`}
                          onClick={() => setCartQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="cart-item__remove"
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              <aside className="cart-summary" aria-label="Order summary">
                <h2>Order summary</h2>
                <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                <fieldset className="fulfillment-options">
                  <legend>Order method</legend>
                  <label>
                    <input
                      type="radio"
                      name="fulfillment-method"
                      value="delivery"
                      checked={fulfillmentMethod === 'delivery'}
                      onChange={() => setFulfillmentMethod('delivery')}
                    />
                    <span>Delivery</span>
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="fulfillment-method"
                      value="pickup"
                      checked={fulfillmentMethod === 'pickup'}
                      onChange={() => setFulfillmentMethod('pickup')}
                    />
                    <span>Pickup</span>
                  </label>
                </fieldset>
                {fulfillmentMethod === 'delivery' && (
                  <div><span>Delivery fee</span><strong>{formatPrice(DELIVERY_FEE)}</strong></div>
                )}
                <div className="cart-summary__total"><span>Total</span><strong>{formatPrice(orderTotal)}</strong></div>
                <Link
                  className="home-hero__button cart-checkout-link"
                  to="/checkout"
                  state={{ fulfillmentMethod }}
                >
                  Checkout
                </Link>
              </aside>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Carts
