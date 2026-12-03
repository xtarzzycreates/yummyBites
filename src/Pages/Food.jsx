import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../Mycomponents/Navbar.jsx'
import Footer from '../Mycomponents/Footer.jsx'
import { useShop } from '../Mycomponents/ShopContext.jsx'
import egusiImage from '../assets/iMAGE/egusi_oups.png'
import ogbonoImage from '../assets/iMAGE/ogbono soup.png'
import seafoodOkraImage from '../assets/iMAGE/Seafood okra.png'
import './Home.css'

const foodImages = {
  egusi: { src: egusiImage, alt: 'Egusi soup with leafy greens' },
  ogbono: { src: ogbonoImage, alt: 'Ogbono soup served in a bowl' },
  seafood: { src: seafoodOkraImage, alt: 'Seafood okra soup' },
  chicken: {
    src: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=85',
    alt: 'Crispy chicken bites',
  },
  rice: {
    src: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85',
    alt: 'A plate of rice with vegetables',
  },
  burger: {
    src: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85',
    alt: 'A cheeseburger with fresh toppings',
  },
  fries: {
    src: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85',
    alt: 'Golden french fries',
  },
  grilled: {
    src: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=85',
    alt: 'A freshly grilled meal',
  },
  salad: {
    src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=85',
    alt: 'A fresh bowl of vegetables',
  },
  snack: {
    src: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=85',
    alt: 'A selection of freshly prepared bites',
  },
}

const foodData = [
  ['egusi-soup', 'Egusi Soup', 'Melon seed soup with greens and a rich, savory taste.', 'Slow-cooked melon seeds, leafy greens, and peppers make this a hearty Nigerian favourite.', 4500, 'egusi'],
  ['ogbono-soup', 'Ogbono Soup', 'A smooth, comforting soup made with ground ogbono seeds.', 'Enjoy the deep, earthy flavour of ogbono with greens and a warming blend of spices.', 4000, 'ogbono'],
  ['seafood-okra', 'Seafood Okra Soup', 'Fresh okra simmered with a generous mix of seafood.', 'A flavorful bowl combining tender okra, fish, and seafood in a peppery broth.', 6500, 'seafood'],
  ['jollof-rice', 'Jollof Rice', 'Smoky tomato rice with a little party in every bite.', 'Long-grain rice cooked in a rich tomato and pepper sauce until fragrant and delicious.', 5000, 'rice'],
  ['fried-rice', 'Nigerian Fried Rice', 'Colorful rice tossed with vegetables and mild spices.', 'A vibrant mix of rice, diced vegetables, and seasoning, stir-fried until light and savory.', 5200, 'rice'],
  ['coconut-rice', 'Coconut Rice', 'Fragrant rice gently cooked in creamy coconut milk.', 'Coconut milk gives this tender rice a subtle sweetness and a comforting, aromatic finish.', 4800, 'rice'],
  ['ofada-rice', 'Ofada Rice & Ayamase', 'Local rice paired with bold green pepper sauce.', 'Distinctive Ofada rice meets Ayamase sauce, slowly cooked with peppers and savory spices.', 7000, 'rice'],
  ['white-rice-stew', 'White Rice & Tomato Stew', 'Steamed rice served with a homestyle tomato stew.', 'Fluffy white rice with a rich tomato and pepper stew, cooked with onions and spices.', 4500, 'rice'],
  ['pounded-yam-egusi', 'Pounded Yam & Egusi', 'Soft pounded yam with a hearty bowl of egusi.', 'Smooth pounded yam pairs beautifully with melon seed soup, leafy greens, and savory seasoning.', 7500, 'egusi'],
  ['eba-egusi', 'Eba & Egusi', 'Warm garri swallow served with classic egusi soup.', 'Enjoy golden eba alongside rich egusi, prepared with greens and a satisfying peppery taste.', 6500, 'egusi'],
  ['fufu-okra', 'Fufu & Okra Soup', 'Soft fufu served with a flavorful okra soup.', 'A soft, comforting swallow with okra soup simmered in a light, savory pepper broth.', 6000, 'seafood'],
  ['amala-ewedu', 'Amala, Ewedu & Gbegiri', 'A beloved trio of amala and traditional Yoruba soups.', 'Soft amala comes with silky ewedu and gently seasoned bean soup for a full local meal.', 6500, 'ogbono'],
  ['semo-ogbono', 'Semovita & Ogbono', 'Smooth semovita served with rich ogbono soup.', 'Pair soft semovita with ogbono soup, greens, and a deep, comforting mix of spices.', 6200, 'ogbono'],
  ['oha-soup', 'Oha Soup', 'Aromatic traditional soup with tender oha leaves.', 'Oha leaves, cocoyam, and a savory broth come together in this filling southeastern classic.', 6000, 'egusi'],
  ['nsala-soup', 'Nsala Soup', 'A light, warming white soup with fresh spices.', 'This peppery white soup is slowly simmered with herbs and tender pieces for a soothing meal.', 6200, 'seafood'],
  ['bitterleaf-soup', 'Bitterleaf Soup', 'A bold, earthy soup balanced with savory seasonings.', 'Carefully washed bitterleaf and a rich broth create a flavorful traditional soup with character.', 6000, 'ogbono'],
  ['afang-soup', 'Afang Soup', 'Leafy Afang soup packed with hearty, savory flavor.', 'Afang leaves and waterleaf are cooked with peppers and seasoning for a nourishing, generous bowl.', 6500, 'egusi'],
  ['edikang-ikong', 'Edikang Ikong', 'A rich vegetable soup full of greens and flavor.', 'A generous blend of leafy vegetables is cooked with spices for a hearty, satisfying traditional soup.', 6800, 'ogbono'],
  ['banga-soup', 'Banga Soup', 'Palm fruit soup with a warm, aromatic spice blend.', 'A richly flavored palm fruit broth simmered with traditional spices for a comforting meal.', 6500, 'seafood'],
  ['groundnut-soup', 'Groundnut Soup', 'Creamy peanut soup with a savory, gently spiced finish.', 'Groundnuts make this smooth soup rich and comforting, with peppers and seasoning adding warmth.', 6000, 'egusi'],
  ['goat-pepper-soup', 'Goat Meat Pepper Soup', 'Tender goat meat in a fragrant pepper broth.', 'Slow-simmered goat meat and aromatic spices bring warmth and gentle heat to every spoonful.', 7000, 'grilled'],
  ['chicken-pepper-soup', 'Chicken Pepper Soup', 'A light, spicy broth with tender chicken pieces.', 'Chicken is simmered until tender in a fragrant pepper soup seasoned with warming local spices.', 6200, 'chicken'],
  ['grilled-tilapia', 'Grilled Tilapia', 'Fresh tilapia grilled with a bright pepper seasoning.', 'Flame-grilled tilapia is seasoned for a smoky finish and served tender, juicy, and full of flavor.', 9000, 'grilled'],
  ['fried-fish', 'Fried Fish', 'Golden fish seasoned with a crisp, savory coating.', 'Fresh fish is seasoned and fried until crisp outside while staying tender and flaky inside.', 7500, 'seafood'],
  ['seafood-platter', 'Seafood Platter', 'A generous mix of seafood with a peppery finish.', 'A satisfying seafood selection prepared with herbs and spice for a bright, savory meal.', 12000, 'seafood'],
  ['beef-suya', 'Beef Suya', 'Peppery grilled beef skewers with a smoky aroma.', 'Thin slices of beef are coated in suya spice and grilled for a savory, gently smoky bite.', 6500, 'grilled'],
  ['beef-kebabs', 'Beef Kebabs', 'Juicy beef pieces grilled with peppers and onions.', 'Tender beef, sweet peppers, and onions are grilled together for a quick, flavorful favorite.', 7000, 'grilled'],
  ['grilled-chicken', 'Grilled Chicken', 'Tender flame-grilled chicken with a peppery finish.', 'Marinated chicken is grilled until juicy, with a lightly charred outside and savory spice.', 7500, 'chicken'],
  ['pepper-chicken', 'Pepper Chicken', 'Spicy chicken bites tossed in a bold pepper sauce.', 'Crispy chicken pieces are coated with peppers and seasoning for a savory, warming kick.', 6000, 'chicken'],
  ['honey-chicken', 'Honey Chicken Bites', 'Crispy chicken glazed with a sweet honey sauce.', 'Golden chicken bites get a glossy honey glaze that balances sweetness with a little savory crunch.', 5800, 'chicken'],
  ['crispy-chicken', 'Crispy Chicken', 'Crunchy, golden chicken freshly prepared to order.', 'A crisp seasoned coating surrounds tender chicken for a satisfying bite from the first crunch.', 6000, 'snack'],
  ['chicken-shawarma', 'Chicken Shawarma', 'Spiced chicken wrapped with fresh vegetables and sauce.', 'Tender seasoned chicken, crisp vegetables, and creamy sauce are tucked into a soft flatbread wrap.', 5500, 'chicken'],
  ['beef-shawarma', 'Beef Shawarma', 'Savory beef and fresh vegetables in a soft wrap.', 'Juicy beef is paired with crunchy vegetables and house sauce in a warm, easy-to-enjoy wrap.', 6000, 'grilled'],
  ['smash-burger', 'Classic Smash Burger', 'Juicy beef patty, melted cheese, and fresh toppings.', 'A seared beef patty and melted cheese come together with crisp toppings in a toasted bun.', 7000, 'burger'],
  ['chicken-burger', 'Chicken Burger', 'A juicy chicken patty with lettuce and house sauce.', 'Crisp lettuce and creamy house sauce complement a golden chicken patty in a soft bun.', 6500, 'burger'],
  ['loaded-fries', 'Loaded Golden Fries', 'Crispy fries finished with cheese, herbs, and house sauce.', 'Golden fries are topped with melted cheese, fresh herbs, and a drizzle of our savory sauce.', 3500, 'fries'],
  ['fried-plantain', 'Fried Plantain', 'Sweet ripe plantain fried until golden at the edges.', 'Ripe plantain is sliced and fried for a caramelized outside and a soft, sweet center.', 2500, 'fries'],
  ['yam-fries', 'Yam Fries', 'Golden yam sticks with a soft center and crisp edges.', 'Fresh yam is cut into thick sticks and fried until crisp outside and fluffy inside.', 3000, 'fries'],
  ['gizdodo', 'Gizdodo', 'A spicy mix of gizzard and sweet fried plantain.', 'Tender gizzard and golden plantain are tossed together with peppers for a sweet-and-savory side.', 5500, 'chicken'],
  ['moi-moi', 'Moi Moi', 'Steamed bean pudding, soft and gently seasoned.', 'Blended beans are steamed with peppers and seasoning into a tender, comforting Nigerian side.', 2200, 'snack'],
  ['akara', 'Akara', 'Light, crisp bean fritters served warm.', 'Freshly blended beans are fried into golden fritters with a crisp outside and soft center.', 1800, 'snack'],
  ['puff-puff', 'Puff Puff', 'Soft, golden dough bites with a hint of sweetness.', 'These fluffy fried dough bites are lightly sweet and make an easy treat to share.', 1500, 'snack'],
  ['meat-pie', 'Meat Pie', 'Flaky pastry filled with a savory meat filling.', 'A buttery crust wraps a warm filling of seasoned minced meat and vegetables.', 1800, 'snack'],
  ['sausage-roll', 'Sausage Roll', 'A golden pastry roll with a savory sausage center.', 'Savory sausage is wrapped in crisp, flaky pastry and baked until golden brown.', 1600, 'snack'],
  ['jollof-spaghetti', 'Jollof Spaghetti', 'Spaghetti tossed in a rich tomato and pepper sauce.', 'Tender spaghetti is coated in a smoky tomato sauce with peppers and a balanced blend of spices.', 4500, 'rice'],
  ['stir-fry-noodles', 'Stir-Fry Noodles', 'Quick-tossed noodles with vegetables and savory seasoning.', 'Springy noodles are stir-fried with colorful vegetables for a fast, flavorful meal.', 4000, 'rice'],
  ['chicken-pasta', 'Chicken Pasta', 'Creamy pasta with tender chicken and herbs.', 'Pasta and juicy chicken are folded into a creamy, herb-seasoned sauce for a comforting plate.', 6500, 'chicken'],
  ['garden-salad', 'Fresh Garden Bowl', 'A colorful bowl of crisp greens and seasonal vegetables.', 'Fresh leaves and crunchy vegetables are served with a light dressing for a bright, refreshing bite.', 4000, 'salad'],
  ['grilled-turkey', 'Grilled Turkey', 'Smoky turkey pieces with a savory pepper seasoning.', 'Turkey is marinated with spices and grilled until tender, juicy, and lightly charred.', 8500, 'grilled'],
  ['goat-asun', 'Goat Meat Asun', 'Smoky chopped goat meat tossed with hot peppers.', 'Grilled goat meat is chopped and tossed with peppers for a bold, smoky, spicy favorite.', 8000, 'grilled'],
]

const foods = foodData.map(([id, name, description, details, price, photo]) => ({
  id,
  name,
  description,
  details,
  price: `₦${price.toLocaleString('en-NG')}`,
  image: foodImages[photo].src,
  imageAlt: foodImages[photo].alt,
}))

function FoodCard({ item, onAddToCart, onShowDetails }) {
  const { favoriteItems, toggleFavorite } = useShop()
  const isFavorite = favoriteItems.some((favorite) => favorite.id === item.id)

  return (
    <article className="home-food-card">
      <div className="home-food-card__image-wrap">
        <button
          className="home-food-card__image-button"
          type="button"
          aria-label={`View details for ${item.name}`}
          onClick={() => onShowDetails(item)}
        >
          <img src={item.image} alt={item.imageAlt} loading="lazy" />
        </button>
        <button
          className={`home-food-card__favorite${isFavorite ? ' is-favorite' : ''}`}
          type="button"
          aria-label={isFavorite ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`}
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(item)}
        >
          <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
        </button>
      </div>
      <div className="home-food-card__content">
        <div>
          <button
            className="home-food-card__name"
            type="button"
            onClick={() => onShowDetails(item)}
          >
            <h3>{item.name}</h3>
          </button>
          <p>{item.description}</p>
        </div>
        <div className="home-food-card__order-row">
          <span className="home-food-card__price">{item.price}</span>
          <button
            className="home-food-card__add"
            type="button"
            aria-label={`Add ${item.name} to cart`}
            onClick={() => onAddToCart(item)}
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export function FoodPreview({
  limit = foods.length,
  title = '50 tasty favourites',
  description = 'Find your next favourite, from hearty local classics to feel-good bites.',
  showSeeMore = false,
  onAddToCart = () => {},
}) {
  const [selectedFood, setSelectedFood] = useState(null)

  return (
    <>
      <section className="home-menu food-menu page-container" id="featured-food" aria-labelledby="featured-title">
        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">Made for your cravings</p>
            <h2 id="featured-title">{title}</h2>
          </div>
          <p>{description}</p>
        </div>

        <div className="home-food-grid">
          {foods.slice(0, limit).map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              onShowDetails={setSelectedFood}
            />
          ))}
        </div>
        {showSeeMore && (
          <Link className="home-see-more" to="/food">See more <span aria-hidden="true">→</span></Link>
        )}
      </section>

      {selectedFood && (
        <div
          className="home-detail-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedFood(null)
          }}
        >
          <section className="home-detail" role="dialog" aria-modal="true" aria-labelledby="home-detail-title">
            <button
              className="home-detail__close"
              type="button"
              aria-label="Close food details"
              onClick={() => setSelectedFood(null)}
            >
              ×
            </button>
            <img className="home-detail__image" src={selectedFood.image} alt={selectedFood.imageAlt} />
            <div className="home-detail__content">
              <p className="home-eyebrow">A little more about this dish</p>
              <h2 id="home-detail-title">{selectedFood.name}</h2>
              <p>{selectedFood.details}</p>
              <div className="home-detail__order-row">
                <span className="home-food-card__price">{selectedFood.price}</span>
                <button
                  className="home-food-card__add"
                  type="button"
                  aria-label={`Add ${selectedFood.name} to cart`}
                  onClick={() => onAddToCart(selectedFood)}
                >
                  <span aria-hidden="true">+</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

function Food() {
  const { addToCart } = useShop()

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <FoodPreview onAddToCart={addToCart} />
      </main>
      <Footer />
    </div>
  )
}

export default Food
