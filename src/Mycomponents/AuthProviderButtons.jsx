function GoogleMark() {
  return (
    <svg
      className="auth-provider__icon"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285f4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11.1c-.5 2.5-2 4.7-4.2 6.1v5.1h6.9c4-3.7 5.8-9 5.8-14.9Z"
      />
      <path
        fill="#34a853"
        d="M24 45c5.6 0 10.3-1.9 13.8-5.3l-6.9-5.3c-1.9 1.3-4.2 2.1-6.9 2.1-5.3 0-9.8-3.6-11.4-8.5H5.5v5.3C8.9 40.2 15.9 45 24 45Z"
      />
      <path
        fill="#fbbc05"
        d="M12.6 28c-.4-1.3-.7-2.6-.7-4s.3-2.8.7-4.1v-5.3H5.5A21 21 0 0 0 3.2 24c0 3.4.8 6.6 2.3 9.4l7.1-5.4Z"
      />
      <path
        fill="#ea4335"
        d="M24 11.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.3 5.1 29.6 3 24 3 15.9 3 8.9 7.8 5.5 14.6l7.1 5.3c1.6-5 6.1-8.8 11.4-8.8Z"
      />
    </svg>
  )
}

function AppleMark() {
  return (
    <svg
      className="auth-provider__icon auth-provider__icon--apple"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M16.37 1.43c.1 1.1-.39 2.19-1.13 2.98-.8.86-2.12 1.52-3.43 1.43-.13-1.08.45-2.18 1.2-2.93.82-.84 2.22-1.46 3.36-1.48ZM20.9 17.12c-.46 1.02-.68 1.48-1.28 2.4-.84 1.3-2.03 2.92-3.51 2.94-1.31.01-1.65-.86-3.43-.85-1.78.01-2.15.87-3.46.85-1.48-.02-2.6-1.48-3.44-2.78-2.35-3.64-2.6-7.9-1.14-10.18 1.03-1.6 2.66-2.55 4.19-2.55 1.56 0 2.54.86 3.83.86 1.25 0 2.01-.86 3.81-.86 1.37 0 2.82.75 3.85 2.04-3.39 1.89-2.84 6.73.58 8.13Z"
      />
    </svg>
  )
}

function AuthProviderButtons({ onProvider }) {
  return (
    <div className="auth-providers">
      <button
        className="auth-provider"
        type="button"
        onClick={() => onProvider('Google')}
      >
        <GoogleMark />
        <span>Continue with Google</span>
      </button>
      <button
        className="auth-provider"
        type="button"
        onClick={() => onProvider('Apple')}
      >
        <AppleMark />
        <span>Continue with Apple</span>
      </button>
    </div>
  )
}

export default AuthProviderButtons
