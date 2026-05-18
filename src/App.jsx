
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import Categorymeals from './pages/Categorymeals'
import Favorites from './pages/Favorites'
import Mealdetails from './pages/Mealdetails'
import Searchresult from './components/Searchresult'
import { FavProvider } from './hooks/Favcontext'

function App() {
  return (
    <BrowserRouter>
      <FavProvider>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/categories' element={<Home />} />
          <Route path='/categories/:name' element={<Categorymeals />} />
          <Route path='/meal/:id' element={<Mealdetails />} />
          <Route path='/favorites' element={<Favorites />} />
          <Route path='/search' element={<Searchresult />} />
          <Route path='*' element={<div className='p-8 text-center text-gray-700'>Page not found</div>} />
        </Routes>
      </FavProvider>
    </BrowserRouter>
  )
}

export default App
