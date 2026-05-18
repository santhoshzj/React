import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Header() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (event) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}`)
      setQuery('')
    }
  }

  return (
    <header className="bg-emerald-500 text-white p-4 shadow-md">
      <nav className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-bold">
            FoodieDB
          </Link>
          <Link to="/categories">Categories</Link>
          <Link to="/favorites">Favorites</Link>
        </div>

        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            type="text"
            placeholder="Search meals..."
            className="bg-white px-4 py-2 rounded-md text-gray-800 placeholder:text-gray-500 focus:outline-none"
          />
          <button type="submit" className="bg-black hover:bg-emerald-700 text-white px-4 py-2 rounded-md">
            Search
          </button>
        </form>
      </nav>
    </header>
  )
}

export default Header
