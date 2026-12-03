import { createContext, useContext, useState } from 'react'

const ShopContext = createContext(null)

export function ShopProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [favoriteItems, setFavoriteItems] = useState([])

  function addToCart(item) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((cartItem) => cartItem.id === item.id)

      if (existingItem) {
        return currentItems.map((cartItem) => (
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        ))
      }

      return [...currentItems, { ...item, quantity: 1 }]
    })
  }

  function setCartQuantity(itemId, quantity) {
    if (quantity < 1) {
      setCartItems((currentItems) => currentItems.filter((item) => item.id !== itemId))
      return
    }

    setCartItems((currentItems) => currentItems.map((item) => (
      item.id === itemId ? { ...item, quantity } : item
    )))
  }

  function removeFromCart(itemId) {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== itemId))
  }

  function toggleFavorite(item) {
    setFavoriteItems((currentItems) => (
      currentItems.some((favorite) => favorite.id === item.id)
        ? currentItems.filter((favorite) => favorite.id !== item.id)
        : [...currentItems, item]
    ))
  }

  function removeFavorite(itemId) {
    setFavoriteItems((currentItems) => currentItems.filter((item) => item.id !== itemId))
  }

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const value = {
    cartItems,
    cartCount,
    favoriteItems,
    addToCart,
    setCartQuantity,
    removeFromCart,
    toggleFavorite,
    removeFavorite,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

export function useShop() {
  const context = useContext(ShopContext)

  if (!context) {
    throw new Error('useShop must be used within a ShopProvider')
  }

  return context
}
