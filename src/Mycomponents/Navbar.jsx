import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BrandLogo from './BrandLogo.jsx'
import { useShop } from './ShopContext.jsx'

function Navbar() {
  const { cartCount, favoriteItems } = useShop()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeNavItem, setActiveNavItem] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const [dropdownOpen, setDropdownOpen] = useState(location.pathname === '/menu')

  function toggleMobileMenu() {
    setMenuOpen((open) => !open)
    if (menuOpen) setDropdownOpen(false)
  }

  function openMenu() {
    const shouldOpenDropdown = location.pathname !== '/menu' || !dropdownOpen
    setActiveNavItem('menu')
    navigate('/menu', { state: { activeNavItem: 'menu' } })
    setDropdownOpen(shouldOpenDropdown)
    setMenuOpen(false)
  }

  const routeActiveItem = {
    '/about': 'about',
    '/contact': 'contact',
  }[location.pathname] || ''
  const selectedNavItem = activeNavItem || location.state?.activeNavItem || routeActiveItem

  return (
    <header className="site-header">
      <div className="navbar page-container">
        <div className="brand" aria-label="YummyBites">
          <BrandLogo />
          <span>Yummy<span className="brand__accent">Bites</span></span>
        </div>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={toggleMobileMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__links${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <Link
            className={`navbar__nav-item${selectedNavItem === 'home' ? ' is-active' : ''}`}
            to="/home"
            state={{ activeNavItem: 'home' }}
            onClick={() => {
              setActiveNavItem('home')
              setMenuOpen(false)
              setDropdownOpen(false)
            }}
          >
            Home
          </Link>
          <div className="navbar__menu-item">
            <button
              className={`navbar__menu-button${selectedNavItem === 'menu' ? ' is-active' : ''}`}
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="navbar-menu-dropdown"
              onClick={openMenu}
            >
              Menu
            </button>
            {dropdownOpen && (
              <div className="navbar__dropdown" id="navbar-menu-dropdown" role="group" aria-label="Menu categories">
                <Link
                  className="navbar__dropdown-link"
                  to="/food"
                  state={{ activeNavItem: 'menu' }}
                  onClick={() => {
                    setActiveNavItem('menu')
                    setDropdownOpen(false)
                    setMenuOpen(false)
                  }}
                >
                  Food
                </Link>
                <Link
                  className="navbar__dropdown-link"
                  to="/drinks"
                  state={{ activeNavItem: 'menu' }}
                  onClick={() => {
                    setActiveNavItem('menu')
                    setDropdownOpen(false)
                    setMenuOpen(false)
                  }}
                >
                  Drinks
                </Link>
              </div>
            )}
          </div>
          <Link
            className={`navbar__nav-item${selectedNavItem === 'about' ? ' is-active' : ''}`}
            to="/about"
            state={{ activeNavItem: 'about' }}
            onClick={() => {
              setActiveNavItem('about')
              setMenuOpen(false)
              setDropdownOpen(false)
            }}
          >
            About us
          </Link>
          <Link
            className={`navbar__nav-item${selectedNavItem === 'contact' ? ' is-active' : ''}`}
            to="/contact"
            state={{ activeNavItem: 'contact' }}
            onClick={() => {
              setActiveNavItem('contact')
              setMenuOpen(false)
              setDropdownOpen(false)
            }}
          >
            Contact
          </Link>
        </nav>

        <div className="navbar__utilities" aria-label="Reservations and saved items">
          <Link className="navbar__icon-link" to="/reservation" aria-label="Make a reservation">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="5" width="17" height="16" rx="2" />
              <path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8 13h2M14 13h2M8 17h2" />
            </svg>
          </Link>
          <Link className="navbar__icon-link" to="/favorite" aria-label={`Favorites, ${favoriteItems.length} items`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
            {favoriteItems.length > 0 && <span className="navbar__badge">{favoriteItems.length}</span>}
          </Link>
          <Link className="navbar__icon-link" to="/carts" aria-label={`Cart, ${cartCount} items`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6" />
              <circle cx="10" cy="20" r="1.3" />
              <circle cx="18" cy="20" r="1.3" />
            </svg>
            {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar
