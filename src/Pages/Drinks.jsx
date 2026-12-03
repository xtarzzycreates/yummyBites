import { useState } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../Mycomponents/Footer.jsx'
import Navbar from '../Mycomponents/Navbar.jsx'
import { useShop } from '../Mycomponents/ShopContext.jsx'
import './Home.css'

const drinkImages = [
  {
    src: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=85',
    alt: 'A creamy strawberry milkshake',
  },
  {
    src: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=85',
    alt: 'A refreshing colorful drink',
  },
  {
    src: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=800&q=85',
    alt: 'A chilled fruit drink with citrus',
  },
  {
    src: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=85',
    alt: 'A bright, refreshing drink',
  },
  {
    src: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=85',
    alt: 'A cold drink served over ice',
  },
  {
    src: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=85',
    alt: 'A fresh blended fruit smoothie',
  },
  {
    src: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=85',
    alt: 'A glass of iced tea',
  },
  {
    src: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=85',
    alt: 'A sparkling drink with ice',
  },
]

const drinkData = [
  ['strawberry-milkshake', 'Strawberry Milkshake', 'Creamy vanilla blended with sweet strawberries.', 'A cool, thick shake made with creamy milk and strawberries for a fruity treat.', 4500, 0],
  ['chocolate-milkshake', 'Chocolate Milkshake', 'Rich chocolate blended into a smooth, creamy shake.', 'A chilled chocolate shake with a deep cocoa flavour and a velvety finish.', 4500, 0],
  ['vanilla-milkshake', 'Vanilla Milkshake', 'Classic vanilla flavour, creamy and extra cold.', 'Smooth vanilla is blended until thick and frosty for a timeless milkshake.', 4200, 0],
  ['oreo-milkshake', 'Oreo Milkshake', 'Cookies, chocolate, and creamy vanilla in one shake.', 'Crunchy chocolate cookies are blended with vanilla for a cool, indulgent drink.', 5000, 0],
  ['caramel-milkshake', 'Caramel Milkshake', 'A creamy shake with a sweet caramel swirl.', 'Velvety vanilla and buttery caramel blend into a rich, chilled favourite.', 4800, 0],
  ['banana-milkshake', 'Banana Milkshake', 'Ripe banana blended with cold, creamy milk.', 'Naturally sweet banana makes this smooth milkshake a satisfying pick-me-up.', 4200, 0],
  ['coffee-milkshake', 'Coffee Milkshake', 'Chilled coffee and milk blended until frothy.', 'A creamy coffee shake combines mellow roast flavour with a refreshing cold finish.', 4800, 0],
  ['peanut-milkshake', 'Peanut Butter Milkshake', 'Nutty peanut butter blended into a creamy shake.', 'A smooth blend of milk and peanut butter makes a filling, sweet-and-salty treat.', 5000, 0],
  ['mango-smoothie', 'Mango Smoothie', 'Ripe mango blended into a bright tropical smoothie.', 'Sweet mango is blended cold for a thick, sunny drink with a naturally fruity taste.', 4000, 1],
  ['strawberry-smoothie', 'Strawberry Smoothie', 'Fresh-tasting strawberries in a cool blended drink.', 'A refreshing blend of strawberries and a creamy base, served chilled.', 4000, 1],
  ['pineapple-smoothie', 'Pineapple Smoothie', 'Tropical pineapple with a refreshing, tangy finish.', 'Juicy pineapple is blended into a cool smoothie that balances sweetness and zing.', 3800, 1],
  ['watermelon-smoothie', 'Watermelon Smoothie', 'Light, juicy watermelon served ice-cold.', 'Fresh watermelon is blended into a hydrating, naturally sweet drink.', 3500, 1],
  ['banana-oat-smoothie', 'Banana Oat Smoothie', 'Banana and oats make a creamy, filling blend.', 'A smooth combination of ripe banana, oats, and milk for a nourishing drink.', 4200, 1],
  ['green-smoothie', 'Green Garden Smoothie', 'A refreshing blend of greens, apple, and citrus.', 'Leafy greens are balanced with fruit for a cool smoothie with a fresh finish.', 4500, 1],
  ['berry-smoothie', 'Mixed Berry Smoothie', 'A sweet-tart blend of berries served chilled.', 'Mixed berries make a bright, fruity smoothie with a refreshing tang.', 4800, 1],
  ['tropical-smoothie', 'Tropical Sunrise Smoothie', 'Mango, pineapple, and banana in one sunny blend.', 'Three tropical fruits come together for a naturally sweet and lively smoothie.', 4500, 1],
  ['zobo', 'Zobo', 'A chilled Nigerian hibiscus drink with a fruity twist.', 'Hibiscus petals are steeped with warming spices and fruit for a bold, refreshing Nigerian classic.', 1800, 2],
  ['kunu-aya', 'Kunu Aya', 'Smooth tiger-nut drink with a gentle natural sweetness.', 'Tiger nuts are blended into a creamy, refreshing drink with a mellow, nutty flavour.', 2500, 2],
  ['kunu-zaki', 'Kunu Zaki', 'A traditional millet drink with warming spices.', 'A lightly spiced Nigerian millet drink, served cold for a refreshing local favourite.', 1500, 2],
  ['chapman', 'Chapman', 'A lively Nigerian mocktail with citrus and fizz.', 'A bright mix of citrus, fruit flavours, and sparkling soda makes a classic party drink.', 3500, 2],
  ['fresh-palm-wine', 'Fresh Palm Wine', 'Traditional palm wine served chilled.', 'A traditional palm sap drink with a distinctive fruity taste. Availability may vary.', 3000, 2],
  ['tigernut-date', 'Tiger Nut & Date Drink', 'Creamy tiger nuts blended with naturally sweet dates.', 'Tiger nuts and dates create a smooth, rich Nigerian drink with a gentle caramel note.', 3000, 2],
  ['soya-milk', 'Soya Milk', 'A chilled, lightly sweet plant-based Nigerian drink.', 'Smooth soybeans are blended into a refreshing dairy-free drink, served cold.', 1800, 2],
  ['fresh-coconut-water', 'Fresh Coconut Water', 'Naturally refreshing coconut water, served cold.', 'Light and hydrating coconut water with a clean, gentle sweetness.', 2500, 2],
  ['ginger-pineapple', 'Ginger Pineapple Juice', 'Pineapple juice with a bright, warming ginger kick.', 'Sweet pineapple and fresh ginger combine in a lively Nigerian-style refreshment.', 2800, 2],
  ['coca-cola', 'Coca-Cola', 'The classic cola, served chilled.', 'A familiar fizzy cola served cold, perfect alongside a meal.', 1200, 3],
  ['fanta-orange', 'Fanta Orange', 'Bright orange fizz with a sweet citrus taste.', 'A chilled orange-flavoured soft drink with lively bubbles.', 1200, 3],
  ['sprite', 'Sprite', 'Crisp lemon-lime soda served ice-cold.', 'A refreshing lemon-lime soft drink with a clean, sparkling finish.', 1200, 3],
  ['pepsi', 'Pepsi', 'A chilled, bold cola with a refreshing fizz.', 'Classic cola flavour and lively bubbles, served cold.', 1200, 3],
  ['7up', '7Up', 'A crisp lemon-lime drink with bright bubbles.', 'A refreshing lemon-lime soda served chilled for a clean citrus taste.', 1200, 3],
  ['mirinda-orange', 'Mirinda Orange', 'Sweet orange soda with a lively sparkle.', 'A bright orange soft drink served cold and fizzy.', 1200, 3],
  ['schweppes', 'Schweppes Bitter Lemon', 'Sparkling citrus with a pleasantly bitter finish.', 'A crisp lemon drink with fine bubbles and a grown-up citrus edge.', 1500, 3],
  ['maltina', 'Maltina', 'A smooth, nourishing malt drink and Nigerian favourite.', 'A rich, non-alcoholic malt drink with a smooth taste, best served chilled.', 1500, 4],
  ['amstel-malta', 'Amstel Malta', 'Full-bodied malt refreshment with a smooth finish.', 'A rich non-alcoholic malt drink, served cold for a satisfying refreshment.', 1600, 4],
  ['beta-malt', 'Beta Malt', 'A classic Nigerian malt drink, served ice-cold.', 'Smooth malt flavour and gentle sweetness make this a familiar local favourite.', 1400, 4],
  ['star-radler', 'Star Radler', 'A light malt-and-citrus refreshment.', 'A chilled, citrusy malt drink with a bright and easy-drinking finish.', 1500, 4],
  ['chivita-orange', 'Chivita Orange Juice', 'A fruity orange juice drink, served chilled.', 'Bright orange flavour makes this a refreshing choice with breakfast or lunch.', 1800, 5],
  ['five-alive', 'Five Alive Citrus', 'A zesty blend of citrus fruit flavours.', 'A chilled fruit drink with lively citrus notes and a sweet, tangy finish.', 1800, 5],
  ['maltina-pineapple', 'Maltina Pineapple', 'Smooth malt refreshment with a tropical pineapple note.', 'A chilled malt drink with a fruity pineapple twist and a smooth finish.', 1600, 4],
  ['apple-juice', 'Fresh Apple Juice', 'Crisp apple juice with a naturally sweet taste.', 'A chilled apple drink with a clean, fruity flavour.', 2500, 5],
  ['orange-juice', 'Fresh Orange Juice', 'Brightly squeezed orange juice, served cold.', 'Fresh-tasting orange juice brings a lively citrus flavour to your meal.', 2800, 5],
  ['lemonade', 'Homemade Lemonade', 'Fresh lemon, a little sweetness, and plenty of ice.', 'Tangy lemon juice is balanced with a touch of sweetness for a simple, refreshing cooler.', 2500, 6],
  ['iced-tea', 'Peach Iced Tea', 'Cool tea with a gentle peach sweetness.', 'Brewed tea is chilled with peach flavour for a light, refreshing drink.', 2800, 6],
  ['iced-coffee', 'Iced Coffee', 'Cold coffee served with milk over ice.', 'A smooth coffee poured over ice with milk for a cool, gently energizing drink.', 3500, 6],
  ['hot-chocolate', 'Hot Chocolate', 'Warm, creamy cocoa for a cosy treat.', 'Rich cocoa and warm milk make a smooth, comforting drink.', 3000, 6],
  ['espresso', 'Espresso', 'A bold, short coffee with a rich aroma.', 'A concentrated shot of coffee with deep roasted notes and a smooth crema.', 2500, 6],
  ['cappuccino', 'Cappuccino', 'Espresso topped with steamed milk and soft foam.', 'Balanced espresso and silky steamed milk make a warm café favourite.', 3500, 6],
  ['bottled-water', 'Bottled Water', 'Clean, refreshing still water served chilled.', 'A cold bottle of water to refresh and enjoy with any meal.', 800, 7],
  ['sparkling-water', 'Sparkling Water', 'Chilled water with a crisp, lively sparkle.', 'Lightly carbonated water served cold for a simple, refreshing sip.', 1500, 7],
  ['vanilla-frappe', 'Vanilla Frappe', 'A frosty vanilla blend topped with creamy foam.', 'Vanilla and ice are blended into a smooth café-style frappe, served cold.', 4000, 0],
]

const drinks = drinkData.map(([id, name, description, details, price, imageIndex]) => ({
  id,
  name,
  description,
  details,
  price: `₦${price.toLocaleString('en-NG')}`,
  image: drinkImages[imageIndex].src,
  imageAlt: drinkImages[imageIndex].alt,
}))

function DrinkCard({ item, onAddToCart, onShowDetails }) {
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
          <span aria-hidden="true">{isFavorite ? '❤️' : '♡'}</span>
        </button>
      </div>
      <div className="home-food-card__content">
        <div>
          <button className="home-food-card__name" type="button" onClick={() => onShowDetails(item)}>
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

export function DrinkPreview({
  limit = drinks.length,
  title = 'Drinks for every mood',
  description = 'From Nigerian favourites to creamy shakes, smoothies, malts, and more.',
  showSeeMore = false,
  onAddToCart = () => {},
}) {
  const [selectedDrink, setSelectedDrink] = useState(null)

  return (
    <>
      <section className="home-menu page-container drinks-menu" aria-labelledby="drinks-title">
        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow">Something refreshing</p>
            <h1 id="drinks-title">{title}</h1>
          </div>
          <p>{description}</p>
        </div>

        <div className="home-food-grid">
          {drinks.slice(0, limit).map((item) => (
            <DrinkCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              onShowDetails={setSelectedDrink}
            />
          ))}
        </div>
        {showSeeMore && (
          <Link className="home-see-more" to="/drinks">See more <span aria-hidden="true">→</span></Link>
        )}
      </section>

      {selectedDrink && (
        <div
          className="home-detail-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedDrink(null)
          }}
        >
          <section className="home-detail" role="dialog" aria-modal="true" aria-labelledby="drink-detail-title">
            <button
              className="home-detail__close"
              type="button"
              aria-label="Close drink details"
              onClick={() => setSelectedDrink(null)}
            >
              ×
            </button>
            <img className="home-detail__image" src={selectedDrink.image} alt={selectedDrink.imageAlt} />
            <div className="home-detail__content">
              <p className="home-eyebrow">A little more about this drink</p>
              <h2 id="drink-detail-title">{selectedDrink.name}</h2>
              <p>{selectedDrink.details}</p>
              <div className="home-detail__order-row">
                <span className="home-food-card__price">{selectedDrink.price}</span>
                <button
                  className="home-food-card__add"
                  type="button"
                  aria-label={`Add ${selectedDrink.name} to cart`}
                  onClick={() => onAddToCart(selectedDrink)}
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

function Drinks() {
  const { addToCart } = useShop()

  return (
    <div className="home-page">
      <Navbar />
      <main className="home-main">
        <DrinkPreview onAddToCart={addToCart} />
      </main>
      <Footer />
    </div>
  )
}

export default Drinks