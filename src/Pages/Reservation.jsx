import { useState } from 'react'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import './Home.css'

function Reservation() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <section className="shop-page page-container" aria-labelledby="reservation-title">
          <div className="contact-heading">
            <p className="home-eyebrow">Save your seat</p>
            <h1 id="reservation-title">Make a reservation</h1>
            <p>Tell us when you would like to visit and we will be ready to welcome you.</p>
          </div>
          <form className="contact-form reservation-form" onSubmit={handleSubmit}>
            <label htmlFor="reservation-name">Full name</label>
            <input id="reservation-name" name="name" type="text" autoComplete="name" required />
            <label htmlFor="reservation-phone">Phone number</label>
            <input id="reservation-phone" name="phone" type="tel" autoComplete="tel" required />
            <label htmlFor="reservation-date">Date</label>
            <input id="reservation-date" name="date" type="date" required />
            <label htmlFor="reservation-time">Time</label>
            <input id="reservation-time" name="time" type="time" required />
            <label htmlFor="reservation-guests">Number of guests</label>
            <input id="reservation-guests" name="guests" type="number" min="1" max="20" defaultValue="2" required />
            <button className="home-hero__button" type="submit">Request reservation</button>
            {submitted && (
              <p className="contact-form__notice" role="status">
                Your details are entered, but reservation requests are not connected to a booking service yet.
                Please call us to confirm your reservation.
              </p>
            )}
          </form>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Reservation