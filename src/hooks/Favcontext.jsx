import { createContext, useState, useContext, useEffect } from 'react'

const STORAGE_KEY = 'favoriteMeals'
const FavContext = createContext(null)

const loadFavoritesFromStorage = () => {
  try {
    const favorites = localStorage.getItem(STORAGE_KEY)
    return favorites ? JSON.parse(favorites) : []
  } catch (error) {
    console.error('Error loading favorites from storage:', error)
    return []
  }
}

export function FavProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFavoritesFromStorage())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch (error) {
      console.error('Error saving favorites to storage:', error)
    }
  }, [favorites])

  const toggle = (meal) => {
    setFavorites((prevFavs) => {
      const isAlreadyFav = prevFavs.some((fav) => fav.idMeal === meal.idMeal)
      return isAlreadyFav ? prevFavs.filter((fav) => fav.idMeal !== meal.idMeal) : [...prevFavs, meal]
    })
  }

  const isFav = (mealId) => favorites.some((fav) => fav.idMeal === mealId)

  return (
    <FavContext.Provider value={{ favorites, toggle, isFav }}>
      {children}
    </FavContext.Provider>
  )
}

export const usefav = () => {
  const context = useContext(FavContext)
  if (!context) {
    throw new Error('usefav must be used within a FavProvider')
  }
  return context
}
