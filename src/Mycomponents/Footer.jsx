import { Link } from 'react-router-dom'
import BrandLogo from './BrandLogo.jsx'
import Button from './Button.jsx'

function Footer() {
  return ( 
    <footer className="site-footer">
      <div className="footer-main page-container">
        <div className="footer-brand">
          <Link to="/home" className="footer-brand__logo" aria-label="YummyBites home">
            <BrandLogo className="brand__logo--footer" />
            <span>Yummy<span className="brand__accent">Bites</span></span>
          </Link>
          <p>Good food. Big joy.</p>
          <div className="social-links" aria-label="Social media">
            <a href="https://instagram.com" aria-label="Instagram">ig</a>
            <a href="https://facebook.com" aria-label="Facebook">f</a>
            <a href="https://tiktok.com" aria-label="TikTok">♪</a>
          </div>
        </div>

        <div className="footer-column">
          <h2>Quick links</h2>
          <Link to="/home">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/deals">Deals</Link>
          <Link to="/about">About us</Link>
        </div>

        <div className="footer-column">
          <h2>Support</h2>
          <span>FAQs</span>
          <span>Delivery</span>
          <span>Track order</span>
          <Link to="/contact">Contact us</Link>
        </div>

        <div className="footer-column footer-contact">
          <h2>Contact</h2>
          <a href="tel:09055511112">Phone: 09055511112</a>
          <a href="mailto:yummybitesfake@gmail.com">Email: yummybitesfake@gmail.com</a>
          <a href="https://maps.google.com/?q=Wumba%2C+Apo%2C+Abuja%2C+Nigeria" target="_blank" rel="noreferrer">
            Address: Wumba, Apo, Abuja, Nigeria
          </a>
          <span>Hours: Monday–Sunday, 9:00 AM–10:00 PM</span>
        </div>
      </div>

      <div className="footer-cta">
        <div>
          <h2>Hungry? Order your favourites!</h2>
          <Button to="/menu">Order now</Button>
        </div>
      </div>

      <div className="footer-bottom page-container">
        <nav className="legal-links" aria-label="Legal">
          <span>Payment methods</span>
          <span>Privacy</span>
          <span>Terms &amp; conditions</span>
        </nav>
        <p>© 2026 YummyBites. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
