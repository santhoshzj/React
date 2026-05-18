import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import LoadingSpinner from '../components/Loadingspinner'
import { fetchmealsbycategory } from '../api/mealdb'
import MealCard from '../components/Mealcard'

function Categorymeals() {
  const { name } = useParams()
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!name) return
    setLoading(true)
    fetchmealsbycategory(name)
      .then((response) => {
        setMeals(response.data.meals || [])
      })
      .catch((error) => {
        console.error('Error fetching meals:', error)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [name])

  if (loading) return <LoadingSpinner />

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-green-800">{name}</h1>
      {meals.length === 0 ? (
        <p className="text-gray-600 text-lg">No meals found for this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Categorymeals;
