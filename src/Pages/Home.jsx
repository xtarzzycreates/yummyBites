import { Link } from 'react-router-dom'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import { useShop } from '../Mycomponents/ShopContext.jsx'
import egusiImage from '../assets/iMAGE/egusi_oups.png'
import { DrinkPreview } from './Drinks.jsx'
import { FoodPreview } from './Food.jsx'
import './Home.css'

function Home() {
  const { addToCart } = useShop()

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <section className="home-hero page-container" aria-labelledby="home-title">
          <div className="home-hero__copy">
            <p className="home-eyebrow">Good food, made with love</p>
            <h1 id="home-title">A little taste of <span>home.</span></h1>
            <p className="home-hero__description">
              From soulful Nigerian favourites to feel-good bites, find something
              delicious for every moment.
            </p>
            <Link className="home-hero__button" to="/menu">Explore our menu</Link>
          </div>
          <div className="home-hero__image" role="img" aria-label="A bowl of freshly made egusi soup">
            <img src={egusiImage} alt="" />
            <div className="home-hero__stamp"><span>Made fresh</span><strong>with love</strong></div>
          </div>
        </section>

        <FoodPreview
          limit={8}
          title="Food favourites"
          description="A few delicious picks to get you started."
          showSeeMore
          onAddToCart={addToCart}
        />
        <DrinkPreview
          limit={8}
          title="Drinks to enjoy"
          description="Cool smoothies, Nigerian favourites, shakes, and more."
          showSeeMore
          onAddToCart={addToCart}
        />
      </main>
      <Footer />
    </div>
  )
}

export default Home
