import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/iMAGE/Logo .png'
import AuthProviderButtons from '../Mycomponents/AuthProviderButtons.jsx'
import './AuthPages.css'

function Login() {
  const [resetMode, setResetMode] = useState(false)
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice(
      resetMode
        ? 'Password reset is not connected yet.'
        : 'Login is ready to connect to an account service.',
    )
  }

  return (
    <main className="auth-page">
      <Link className="auth-home-link" to="/home" aria-label="Go to home page">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z" />
        </svg>
      </Link>
      <section className="auth-card" aria-labelledby="login-title">
        <Link className="auth-card__brand" to="/" aria-label="YummyBite welcome page">
          <img className="auth-card__logo" src={logo} alt="YummyBite" />
        </Link>
        <p className="auth-card__eyebrow">Welcome back</p>
        <h1 className="auth-card__title" id="login-title">
          {resetMode ? 'Reset your password' : 'Log in to YummyBite'}
        </h1>
        <p className="auth-card__intro">
          {resetMode
            ? 'Enter your email address to request a password reset.'
            : 'Log in to pick up where your cravings left off.'}
        </p>

        {!resetMode && (
          <AuthProviderButtons
            onProvider={(provider) =>
              setNotice(`${provider} login needs an authentication provider to be connected.`)
            }
          />
        )}

        {!resetMode && <div className="auth-divider"><span>or log in with email</span></div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />

          {!resetMode && (
            <>
              <div className="auth-label-row">
                <label htmlFor="login-password">Password</label>
                <button
                  className="auth-text-button"
                  type="button"
                  onClick={() => {
                    setResetMode(true)
                    setNotice('')
                  }}
                >
                  Forgot password?
                </button>
              </div>
              <input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Your password"
                required
              />
            </>
          )}

          <button className="auth-submit" type="submit">
            {resetMode ? 'Request password reset' : 'Log in'}
          </button>
        </form>

        {notice && <p className="auth-notice" role="status">{notice}</p>}

        {resetMode ? (
          <p className="auth-switch">
            Remembered it?{' '}
            <button
              className="auth-text-button"
              type="button"
              onClick={() => {
                setResetMode(false)
                setNotice('')
              }}
            >
              Back to log in
            </button>
          </p>
        ) : (
          <p className="auth-switch">
            Don&apos;t have an account? <Link to="/signup">Sign up</Link>
          </p>
        )}
      </section>
    </main>
  )
}

export default Login