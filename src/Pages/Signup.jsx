import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/iMAGE/Logo .png'
import AuthProviderButtons from '../Mycomponents/AuthProviderButtons.jsx'
import './AuthPages.css'

function Signup() {
  const [signupMethod, setSignupMethod] = useState('email')
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('Your sign-up form is ready to connect to an account service.')
  }

  function showProviderNotice(provider) {
    setNotice(`${provider} sign-up needs an authentication provider to be connected.`)
  }

  return (
    <main className="auth-page">
      <Link className="auth-home-link" to="/home" aria-label="Go to home page">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z" />
        </svg>
      </Link>
      <section className="auth-card" aria-labelledby="signup-title">
        <Link className="auth-card__brand" to="/" aria-label="YummyBite welcome page">
          <img className="auth-card__logo" src={logo} alt="YummyBite" />
        </Link>
        <p className="auth-card__eyebrow">Welcome to YummyBite</p>
        <h1 className="auth-card__title" id="signup-title">Create your account</h1>
        <p className="auth-card__intro">Sign up to get started with delicious moments.</p>

        <AuthProviderButtons onProvider={showProviderNotice} />

        <div className="auth-divider"><span>or sign up with</span></div>

        <div className="auth-methods" aria-label="Choose a sign-up method">
          <button
            className={`auth-method${signupMethod === 'email' ? ' is-selected' : ''}`}
            type="button"
            aria-pressed={signupMethod === 'email'}
            onClick={() => {
              setSignupMethod('email')
              setNotice('')
            }}
          >
            Email
          </button>
          <button
            className={`auth-method${signupMethod === 'phone' ? ' is-selected' : ''}`}
            type="button"
            aria-pressed={signupMethod === 'phone'}
            onClick={() => {
              setSignupMethod('phone')
              setNotice('')
            }}
          >
            Phone number
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="signup-name">Full name</label>
          <input
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
          />

          <label htmlFor="signup-contact">
            {signupMethod === 'email' ? 'Email address' : 'Phone number'}
          </label>
          <input
            id="signup-contact"
            name={signupMethod}
            type={signupMethod === 'email' ? 'email' : 'tel'}
            autoComplete={signupMethod === 'email' ? 'email' : 'tel'}
            placeholder={signupMethod === 'email' ? 'you@example.com' : '+1 555 000 0000'}
            required
          />

          <label htmlFor="signup-password">Password</label>
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="At least 8 characters"
            required
          />

          <button className="auth-submit" type="submit">Create account</button>
        </form>

        {notice && <p className="auth-notice" role="status">{notice}</p>}

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </section>
    </main>
  )
}

export default Signup