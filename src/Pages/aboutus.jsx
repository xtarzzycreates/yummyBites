import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/iMAGE/Logo .png'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import './Home.css'

const team = [
  {
    role: 'Restaurant Manager',
    description: 'Helping make every visit and order welcoming, smooth, and memorable.',
  },
  {
    role: 'Head Chef',
    description: 'Bringing care and flavour to the Nigerian and international dishes we serve.',
  },
  {
    role: 'Customer Care',
    description: 'Here to help with menu questions, orders, and feedback from our guests.',
  },
]

const offerings = [
  {
    title: 'Nigerian favourites',
    description: 'Enjoy familiar local dishes, hearty soups, rice meals, and satisfying sides.',
    icon: '🍲',
  },
  {
    title: 'International meals',
    description: 'Explore well-loved meals and flavours from around the world.',
    icon: '🍽️',
  },
  {
    title: 'Shawarmas',
    description: 'Enjoy a flavour-packed wrap for a quick bite or a satisfying meal on the go.',
    icon: '🌯',
  },
  {
    title: 'Burgers',
    description: 'Dig into a hearty burger when you are craving a classic, filling favourite.',
    icon: '🍔',
  },
  {
    title: 'Drinks and treats',
    description: 'Pair your meal with refreshing drinks, smoothies, or a sweet milkshake.',
    icon: '🥤',
  },
]

function AboutUs() {
  const [showMore, setShowMore] = useState(false)
  const [reviews, setReviews] = useState([])
  const [reviewName, setReviewName] = useState('')
  const [reviewRating, setReviewRating] = useState('5')
  const [reviewComment, setReviewComment] = useState('')

  function submitReview(event) {
    event.preventDefault()
    setReviews((currentReviews) => [
      {
        id: `${Date.now()}-${currentReviews.length}`,
        name: reviewName.trim(),
        rating: Number(reviewRating),
        comment: reviewComment.trim(),
      },
      ...currentReviews,
    ])
    setReviewName('')
    setReviewRating('5')
    setReviewComment('')
  }

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <section className="shop-page page-container about-page" aria-labelledby="about-title">
          <div className="about-hero">
            <img className="about-hero__logo" src={logo} alt="Yummy Bites logo" />
            <p className="home-eyebrow">Good food. Big joy.</p>
            <h1 id="about-title">A little more about Yummy Bites</h1>
            <p className="about-hero__intro">
              Your spot for delicious Nigerian favourites, international meals, shawarmas,
              burgers, and refreshing drinks in Abuja, Nigeria.
            </p>
            <p className="about-location"><span aria-hidden="true">📍</span> Abuja, Nigeria</p>
            <Link className="home-hero__button" to="/menu">Explore the menu</Link>
          </div>

          <section className="about-section" aria-labelledby="story-title">
            <div className="about-section__heading">
              <p className="home-eyebrow">Our story</p>
              <h2 id="story-title">Good meals bring people together</h2>
            </div>
            <p className="about-section__copy">
              At Yummy Bites, we make it easy to find something delicious for every craving.
              From comforting Nigerian dishes to international favourites, shawarmas,
              burgers, smoothies, and chilled drinks, there is something to enjoy and share.
            </p>
            {showMore && (
              <p className="about-section__copy">
                Whether you are picking up a quick meal, ordering for a relaxed day at home,
                or choosing food to share with friends, we want your experience to feel
                welcoming from the first menu browse to the last bite. We are proud to serve
                our Abuja community and look forward to hearing what you enjoy.
              </p>
            )}
            <button
              className="about-see-more"
              type="button"
              aria-expanded={showMore}
              onClick={() => setShowMore((isShowing) => !isShowing)}
            >
              {showMore ? 'See less' : 'See more'}
            </button>
          </section>

          <section className="about-section" aria-labelledby="offerings-title">
            <div className="about-section__heading">
              <p className="home-eyebrow">Something for every craving</p>
              <h2 id="offerings-title">What you can enjoy</h2>
            </div>
            <div className="about-offerings">
              {offerings.map((offering) => (
                <article className="about-offering" key={offering.title}>
                  <span className="about-offering__icon" aria-hidden="true">{offering.icon}</span>
                  <h3>{offering.title}</h3>
                  <p>{offering.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section" aria-labelledby="team-title">
            <div className="about-section__heading">
              <p className="home-eyebrow">The people behind your experience</p>
              <h2 id="team-title">Meet our team</h2>
            </div>
            <div className="about-team">
              {team.map((member) => (
                <article className="about-team-card" key={member.role}>
                  <img src={logo} alt="Yummy Bites logo" />
                  <h3>{member.role}</h3>
                  <p>{member.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section about-reviews" aria-labelledby="reviews-title">
            <div className="about-section__heading">
              <p className="home-eyebrow">Your voice matters</p>
              <h2 id="reviews-title">Reviews and comments</h2>
              <p>Tell us about your food and service experience.</p>
            </div>
            <form className="about-review-form" onSubmit={submitReview}>
              <label htmlFor="review-name">Your name</label>
              <input
                id="review-name"
                name="reviewName"
                type="text"
                autoComplete="name"
                value={reviewName}
                onChange={(event) => setReviewName(event.target.value)}
                placeholder="Enter your name"
                required
              />
              <label htmlFor="review-rating">Your rating</label>
              <select
                id="review-rating"
                name="reviewRating"
                value={reviewRating}
                onChange={(event) => setReviewRating(event.target.value)}
              >
                <option value="5">★★★★★ — Excellent</option>
                <option value="4">★★★★☆ — Very good</option>
                <option value="3">★★★☆☆ — Good</option>
                <option value="2">★★☆☆☆ — Could be better</option>
                <option value="1">★☆☆☆☆ — Needs improvement</option>
              </select>
              <label htmlFor="review-comment">Your comment</label>
              <textarea
                id="review-comment"
                name="reviewComment"
                rows="4"
                value={reviewComment}
                onChange={(event) => setReviewComment(event.target.value)}
                placeholder="Share your feedback about our food or service"
                required
              />
              <button className="home-hero__button" type="submit">Post review</button>
            </form>

            {reviews.length > 0 ? (
              <div className="about-review-list" aria-live="polite">
                {reviews.map((review) => (
                  <article className="about-review" key={review.id}>
                    <div className="about-review__heading">
                      <h3>{review.name}</h3>
                      <span aria-label={`${review.rating} out of 5 stars`}>
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </span>
                    </div>
                    <p>{review.comment}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="about-reviews__empty">No reviews yet. Be the first to share feedback.</p>
            )}
          </section>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default AboutUs
