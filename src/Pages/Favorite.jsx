import { Link } from 'react-router-dom'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import { useShop } from '../Mycomponents/ShopContext.jsx'
import './Home.css'

function Favorite() {
  const { favoriteItems, toggleFavorite, addToCart } = useShop()

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <section className="shop-page page-container" aria-labelledby="favorites-title">
          <div className="home-section-heading">
            <div>
              <p className="home-eyebrow">Saved for later</p>
              <h1 id="favorites-title">Your favourites</h1>
            </div>
            <p>{favoriteItems.length} saved {favoriteItems.length === 1 ? 'item' : 'items'}</p>
          </div>

          {favoriteItems.length === 0 ? (
            <div className="shop-empty-state">
              <span aria-hidden="true">♡</span>
              <h2>No favourites yet</h2>
              <p>Tap the heart on a food or drink card to save it here.</p>
              <Link className="home-hero__button" to="/menu">Explore the menu</Link>
            </div>
          ) : (
            <div className="home-food-grid">
              {favoriteItems.map((item) => (
                <article className="home-food-card" key={item.id}>
                  <div className="home-food-card__image-wrap">
                    <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    <button
                      className="home-food-card__favorite is-favorite"
                      type="button"
                      aria-label={`Remove ${item.name} from favourites`}
                      aria-pressed="true"
                      onClick={() => toggleFavorite(item)}
                    >
                      <span aria-hidden="true">❤️</span>
                    </button>
                  </div>
                  <div className="home-food-card__content">
                    <div>
                      <h2 className="favorite-card__name">{item.name}</h2>
                      <p>{item.description}</p>
                    </div>
                    <div className="home-food-card__order-row">
                      <span className="home-food-card__price">{item.price}</span>
                      <button
                        className="home-food-card__add"
                        type="button"
                        aria-label={`Add ${item.name} to cart`}
                        onClick={() => addToCart(item)}
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Favorite