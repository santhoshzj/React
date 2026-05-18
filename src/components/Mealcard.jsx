import { Link } from 'react-router-dom'
import Favbutton from './Favbutton'
import { usefav } from '../hooks/Favcontext'

function MealCard({ meal }) {
  const { toggle, isFav } = usefav()
  const isFavorite = isFav(meal.idMeal)

  return (
    <div className="relative">
      <Favbutton meal={meal} onToggle={toggle} isFavorite={isFavorite} />
      <Link
        to={`/meal/${meal.idMeal}`}
        className="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 transform"
      >
        <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-800">{meal.strMeal}</h2>
        </div>
      </Link>
    </div>
  )
}

export default MealCard;
