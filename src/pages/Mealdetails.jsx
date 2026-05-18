import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import LoadingSpinner from '../components/Loadingspinner'
import { fetchmealbyid } from '../api/mealdb'
import { usefav } from '../hooks/Favcontext'
import Favbutton from '../components/Favbutton'

function Mealdetails() {
  const { id } = useParams()
  const [meal, setMeal] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { toggle, isFav } = usefav()

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError('')

    fetchmealbyid(id)
      .then((response) => {
        const foundMeal = response.data.meals?.[0] || null
        if (!foundMeal) {
          setError('Meal details could not be loaded.')
          return
        }
        setMeal(foundMeal)
      })
      .catch((fetchError) => {
        console.error('Error fetching meal details:', fetchError)
        setError('Unable to load meal details.')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  if (loading) return <LoadingSpinner />

  if (error || !meal) {
    return (
      <div className="max-w-6xl mx-auto p-4">
        <p className="text-red-600">{error || 'Meal not found.'}</p>
        <Link to="/" className="text-emerald-600 hover:underline">
          Back to home
        </Link>
      </div>
    )
  }

  const ingredients = []
  for (let i = 1; i <= 20; i += 1) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure ? measure : ''} ${ingredient}`.trim())
    }
  }

  const isFavorite = isFav(meal.idMeal)

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="mb-6 flex flex-col lg:flex-row gap-6 items-start">
        <div className="relative w-full lg:w-1/2">
          <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full rounded-xl shadow-lg object-cover" />
          <div className="absolute top-4 right-4">
            <Favbutton meal={meal} onToggle={toggle} isFavorite={isFavorite} />
          </div>
        </div>

        <div className="w-full lg:w-1/2">
          <h1 className="text-4xl font-bold text-green-800 mb-3">{meal.strMeal}</h1>
          <p className="text-gray-600 mb-4">{meal.strCategory} • {meal.strArea}</p>
          <p className="text-gray-700 leading-relaxed">{meal.strInstructions}</p>
          <div className="mt-6">
            <h2 className="text-2xl font-semibold mb-3">Ingredients</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-disc list-inside text-gray-700">
              {ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {meal.strYoutube && (
            <div className="mt-6">
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-700 hover:underline"
              >
                Watch recipe video
              </a>
            </div>
          )}
          <Link to="/" className="inline-block mt-6 text-emerald-700 hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Mealdetails;
