import { useState } from 'react'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import './Home.css'

const CONTACT_PHONE = '09055511112'
const WHATSAPP_URL = 'https://wa.me/2349055511112'
const CONTACT_EMAIL = 'yummybitesfake@gmail.com'
const CONTACT_ADDRESS = 'Wumba, Apo, Abuja, Nigeria'
const MAPS_URL = 'https://maps.google.com/?q=Wumba%2C+Apo%2C+Abuja%2C+Nigeria'
const OPENING_HOURS = 'Monday–Sunday, 9:00 AM–10:00 PM'

function Contacts() {
  const [formNotice, setFormNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setFormNotice('This message form is not connected yet. Please contact us by phone, WhatsApp, or email.')
  }

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <section className="shop-page page-container contact-page" aria-labelledby="contact-title">
          <header className="contact-heading">
            <p className="home-eyebrow">We would love to hear from you</p>
            <h1 id="contact-title">Contact Yummy Bites</h1>
            <p>Questions about the menu, your order, or visiting us? Get in touch.</p>
          </header>

          <div className="contact-layout">
            <section className="contact-details" aria-label="Contact information">
              <article className="contact-card">
                <span aria-hidden="true">📞</span>
                <div>
                  <h2>Call us</h2>
                  <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>
                </div>
              </article>
              <article className="contact-card">
                <span aria-hidden="true">💬</span>
                <div>
                  <h2>WhatsApp</h2>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Chat with us</a>
                </div>
              </article>
              <article className="contact-card">
                <span aria-hidden="true">✉️</span>
                <div>
                  <h2>Email</h2>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </div>
              </article>
              <article className="contact-card">
                <span aria-hidden="true">📍</span>
                <div>
                  <h2>Find us</h2>
                  <a href={MAPS_URL} target="_blank" rel="noreferrer">{CONTACT_ADDRESS}</a>
                </div>
              </article>
              <article className="contact-card">
                <span aria-hidden="true">🕒</span>
                <div>
                  <h2>Opening hours</h2>
                  <p>{OPENING_HOURS}</p>
                </div>
              </article>
            </section>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send us a message</h2>
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                required
              />
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="How can we help?"
                required
              />
              <button className="home-hero__button" type="submit">Send message</button>
              {formNotice && <p className="contact-form__notice" role="status">{formNotice}</p>}
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Contacts