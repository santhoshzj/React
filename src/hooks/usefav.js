import { useState,useEffect,React } from "react";

const STORAGE_KEY = 'favoriteMeals';

const loadfavoritesfromstorage = () => {
    try {
        const favorites = localStorage.getItem(STORAGE_KEY);
        return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
        console.error('Error loading favorites from storage:', error);
        return [];
    }

};
export default function useFav() {
    const [favorites, setFavorites] = useState(loadfavoritesfromstorage());
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
        } catch (error) {
            console.error('Error saving favorites to storage:', error);
        }
    }, [favorites]);

    const toggle=(meal) => {
        setFavorites((prevFavs) => {
            const isAlreadyFav = prevFavs.some((fav) => fav.idMeal === meal.idMeal);
            
            return isAlreadyFav? prevFavs.filter((fav) => fav.idMeal !== meal.idMeal) : [...prevFavs, meal];
        });
    };
    const isFav = (mealId) => favorites.some((fav) => fav.idMeal === mealId);
    return {favorites, toggle, isFav};
    }
