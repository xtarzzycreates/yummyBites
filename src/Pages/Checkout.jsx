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

function Checkout() {
  const { cartItems } = useShop()
  const { state } = useLocation()
  const fulfillmentMethod = state?.fulfillmentMethod === 'pickup' ? 'pickup' : 'delivery'
  const subtotal = cartItems.reduce((total, item) => total + getPrice(item) * item.quantity, 0)
  const deliveryFee = fulfillmentMethod === 'delivery' ? DELIVERY_FEE : 0
  const total = subtotal + deliveryFee
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <section className="shop-page page-container checkout-page" aria-labelledby="checkout-title">
          <div className="home-section-heading">
            <div>
              <p className="home-eyebrow">Almost there</p>
              <h1 id="checkout-title">Checkout</h1>
            </div>
            <p>{fulfillmentMethod === 'delivery' ? 'Delivery order' : 'Pickup order'}</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="shop-empty-state">
              <h2>Your cart is empty</h2>
              <p>Add items to your cart before checking out.</p>
              <Link className="home-hero__button" to="/menu">Browse menu</Link>
            </div>
          ) : (
            <div className="checkout-layout">
              <form className="checkout-form" onSubmit={handleSubmit}>
                <h2>Contact and order details</h2>
                <label htmlFor="checkout-name">Full name</label>
                <input
                  id="checkout-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  required
                />
                <label htmlFor="checkout-whatsapp">WhatsApp number</label>
                <input
                  id="checkout-whatsapp"
                  name="whatsapp"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. 08012345678"
                  required
                />
                {fulfillmentMethod === 'delivery' && (
                  <>
                    <label htmlFor="checkout-address">Full delivery address</label>
                    <textarea
                      id="checkout-address"
                      name="address"
                      rows="4"
                      autoComplete="street-address"
                      placeholder="Enter your full delivery address"
                      required
                    />
                  </>
                )}
                <fieldset className="checkout-payment">
                  <legend>Payment method</legend>
                  <label className="checkout-payment__option">
                    <input
                      type="radio"
                      name="payment-method"
                      value="bank-transfer"
                      defaultChecked
                    />
                    <span>Bank transfer</span>
                  </label>
                  <div className="checkout-transfer-details">
                    <h3>Transfer to this account</h3>
                    <dl>
                      <div><dt>Bank</dt><dd>OPay</dd></div>
                      <div><dt>Account name</dt><dd>Egbuchulam Esther Chiamaka</dd></div>
                      <div><dt>Account number</dt><dd>9066563021</dd></div>
                    </dl>
                    <p>After transferring, provide your payment reference and upload the receipt.</p>
                  </div>
                  <label htmlFor="transfer-reference">Transfer reference</label>
                  <input
                    id="transfer-reference"
                    name="transferReference"
                    type="text"
                    placeholder="Enter your transfer reference"
                    required
                  />
                  <label htmlFor="payment-receipt">Upload payment receipt</label>
                  <input
                    id="payment-receipt"
                    name="paymentReceipt"
                    type="file"
                    accept="image/*,.pdf"
                    required
                  />
                </fieldset>
                <button className="home-hero__button" type="submit">Place order</button>
                {submitted && (
                  <p className="checkout-form__notice" role="status">
                    The form is complete, but order submission and receipt upload are not connected to a server yet.
                  </p>
                )}
              </form>

              <aside className="checkout-summary" aria-label="Order summary">
                <h2>Order summary</h2>
                {cartItems.map((item) => (
                  <div className="checkout-summary__item" key={item.id}>
                    <span>{item.name} × {item.quantity}</span>
                    <strong>{formatPrice(getPrice(item) * item.quantity)}</strong>
                  </div>
                ))}
                <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
                <div>
                  <span>{fulfillmentMethod === 'delivery' ? 'Delivery fee' : 'Pickup'}</span>
                  <strong>{fulfillmentMethod === 'delivery' ? formatPrice(DELIVERY_FEE) : 'Free'}</strong>
                </div>
                <div className="checkout-summary__total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
                <Link
                  className="checkout-summary__back"
                  to="/carts"
                  state={{ fulfillmentMethod }}
                >
                  Back to cart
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

export default Checkout
