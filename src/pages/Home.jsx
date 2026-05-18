import React, { useEffect, useState } from 'react';
import Loadingspinner from '../components/Loadingspinner';
import { fetchcategories } from '../api/mealdb';
import { Link } from 'react-router-dom';

function Home() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchcategories()
      .then((response) => {
        setCategories(response.data.categories);
      })
      .catch((error) => {
        console.error('Error fetching categories:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <Loadingspinner />;

  return (
    <div className="max-w-6xl mx-auto p-4">
    
    <div className="text-center mb-8">

        <h1 className='text-3xl font-bold mb-4 text-green-800 tracking-tight'>Browse meals by category</h1>
        <p className='mt-3 text-gray-600 text-lg font-semibold'>Discover delicious recipes from around the world</p>
    </div>
    <div className='h-1 w-32 bg-green-500 mx-auto'></div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 ">
      {categories.map((category) => (
        <Link to={`/categories/${category.strCategory}`} key={category.idCategory} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300  cursor-pointer transform hover:-translate-y-1">
          <img src={category.strCategoryThumb} alt={category.strCategory} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h2 className="text-xl font-bold mb-2">{category.strCategory}</h2>
            <p className="text-gray-600 text-sm">{category.strCategoryDescription.substring(0, 100)}...</p>
          </div>
        </Link>
      ))}
    </div>
    </div>
      
  );
}

export default Home;
