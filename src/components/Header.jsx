import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-logo">AfterCredits</Link>
      <nav className="header-nav" aria-label="Main">
        <NavLink to="/watchlist">Watchlist</NavLink>
        <NavLink to="/watched">Watched</NavLink>
      </nav>
    </header>
  )
}

export default Header
