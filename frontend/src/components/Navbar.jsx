import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import { getNavigationMenus } from '../services/api'
import './Navbar.css'

function Navbar() {
  const [menus, setMenus] = useState([])
  const [error, setError] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem('access'))
  )

  const navigate = useNavigate()

  useEffect(() => {
    async function loadMenus() {
      try {
        const data = await getNavigationMenus()
        setMenus(data)
      } catch (err) {
        setError(err.message)
      }
    }

    loadMenus()
  }, [])

  function handleLogout() {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    setIsLoggedIn(false)
    setMenuOpen(false)
    navigate('/login')
  }

  function handleSearch(e) {
    e.preventDefault()
    const query = search.trim()

    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`)
      setSearch('')
      setMenuOpen(false)
    }
  }

  return (
    <nav className="navbar">
      <Logo />

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
        {menus
          .filter((menu) => {
            const title = menu.title.toLowerCase()
            return title !== 'login' && title !== 'logout' && title !== 'search'
          })
          .map((menu) => (
            <li key={menu.id}>
              <Link
                to={menu.link}
                onClick={() => setMenuOpen(false)}
              >
                {menu.title}
              </Link>
            </li>
          ))}

        <li>
          {isLoggedIn ? (
            <button className="nav-auth-button" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
          )}
        </li>
      </ul>

      <form className="navbar-search" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" aria-label="Search">
          Search
        </button>
      </form>

      {error && <p className="navbar-error">Menu could not be loaded.</p>}
    </nav>
  )
}

export default Navbar
