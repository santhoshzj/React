import axios from "axios";
const base = "https://www.themealdb.com/api/json/v1/1/";

export const fetchcategories = () => axios.get(`${base}categories.php`);
export const fetchmealsbycategory = (category) => axios.get(`${base}filter.php?c=${category}`);
export const fetchmealbyid = (id) => axios.get(`${base}lookup.php?i=${id}`);
export const searchmeal= (query) => axios.get(`${base}search.php?s=${query}`);