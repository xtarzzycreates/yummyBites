import { useState } from 'react'

function FoodCard({ item, onAddToCart }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  function addToCart() {
    onAddToCart()
    setIsAdded(true)
    window.setTimeout(() => setIsAdded(false), 1200)
  }

  return (
    <article className="food-card">
      <div className="food-card__image-wrap">
        <img className="food-card__image" src={item.image} alt={item.imageAlt} loading="lazy" />
        {item.deal && <span className="food-card__badge">Fan favourite</span>}
        <button
          className={`food-card__favorite${isFavorite ? ' is-favorite' : ''}`}
          type="button"
          aria-label={
            isFavorite
              ? `Remove ${item.name} from favourites`
              : `Add ${item.name} to favourites`
          }
          aria-pressed={isFavorite}
          onClick={() => setIsFavorite((favorite) => !favorite)}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="food-card__details">
        <div>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
        </div>
        <div className="food-card__order-row">
          <span className="food-card__price">${item.price.toFixed(2)}</span>
          <button className="button button--add" type="button" onClick={addToCart}>
            <span aria-hidden="true">{isAdded ? '✓' : '+'}</span>
            <span>{isAdded ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
