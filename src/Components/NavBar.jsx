import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <header className="sidebar">
      <div>
        <p className="brand-kicker">Daily</p>
        <h1>News App</h1>
      </div>

      <nav className="nav-links" aria-label="Principal">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/news">News</NavLink>
        <NavLink to="/categories">Categories</NavLink>
      </nav>

      <p className="sidebar-note">
        Curado por tus intereses, actualizado desde la API.
      </p>
    </header>
  )
}

export default NavBar
