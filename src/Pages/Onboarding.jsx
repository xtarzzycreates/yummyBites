import { Link } from 'react-router-dom'
import logo from '../assets/iMAGE/Logo .png'
import './Onboarding.css'

function Onboarding() {
  return (
    <main className="onboarding">
      <section className="onboarding__content" aria-labelledby="onboarding-title">
        <img
          className="onboarding__logo"
          src={logo}
          alt="YummyBite"
        />
        <h1 className="onboarding__title" id="onboarding-title">
          Good Food. Great Moments.
        </h1>
        <p className="onboarding__description">
          Delicious meals, refreshing drinks and unforgettable experiences, all
          just a few clicks away.
        </p>
        <Link className="onboarding__button" to="/signup">
          GET STARTED
        </Link>
      </section>
    </main>
  )
}

export default Onboarding
