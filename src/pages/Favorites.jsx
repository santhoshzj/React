import { usefav } from '../hooks/Favcontext'
import MealCard from '../components/Mealcard'

function Favorites() {
  const { favorites } = usefav()

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-green-800">Your Favorites</h1>
      {favorites.length === 0 ? (
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-700">You haven’t saved any favorite meals yet.</p>
          <p className="mt-2 text-sm text-gray-500">Browse categories or search for meals to add favorites.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((meal) => (
            <MealCard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites;
