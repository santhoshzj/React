import { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import LoadingSpinner from './Loadingspinner'
import { searchmeal } from '../api/mealdb'
import MealCard from './Mealcard'

function Searchresult() {
  const location = useLocation()
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const query = new URLSearchParams(location.search).get('q') || ''

  useEffect(() => {
    if (!query) {
      setMeals([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')

    searchmeal(query)
      .then((response) => {
        setMeals(response.data.meals || [])
      })
      .catch((fetchError) => {
        console.error('Error searching meals:', fetchError)
        setError('Unable to fetch results at this time.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [query])

  if (loading) return <LoadingSpinner />

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-green-800">Search Results</h1>
        <p className="text-gray-600 mt-2">Query: <span className="font-semibold">{query || 'None'}</span></p>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {!query ? (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-700">Enter a search term in the header to find meals.</p>
        </div>
      ) : meals.length === 0 ? (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-700">No meals found for &quot;{query}&quot;.</p>
          <Link to="/" className="inline-block mt-4 text-emerald-600 hover:underline">Browse categories</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Searchresult;
