import { Link } from 'react-router-dom'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import './Home.css'

function Menu() {
  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main menu-landing">
        <section className="menu-landing__intro page-container" aria-labelledby="menu-title">
          <p className="home-eyebrow">Good food. Great drinks.</p>
          <h1 id="menu-title">What are you craving?</h1>
          <p>Choose a menu to explore freshly prepared favourites and refreshing sips.</p>
          <div className="menu-landing__choices">
            <Link className="menu-choice menu-choice--food" to="/food">
              <span className="menu-choice__icon" aria-hidden="true">🍲</span>
              <span className="menu-choice__eyebrow">Made with love</span>
              <strong>Food</strong>
              <span>Explore Nigerian classics and feel-good meals.</span>
              <span className="menu-choice__action">Browse food <span aria-hidden="true">→</span></span>
            </Link>
            <Link className="menu-choice menu-choice--drinks" to="/drinks">
              <span className="menu-choice__icon" aria-hidden="true">🥤</span>
              <span className="menu-choice__eyebrow">Pour something lovely</span>
              <strong>Drinks</strong>
              <span>Milkshakes, smoothies, Nigerian drinks, and more.</span>
              <span className="menu-choice__action">Browse drinks <span aria-hidden="true">→</span></span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Menu