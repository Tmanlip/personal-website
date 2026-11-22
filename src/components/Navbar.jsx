import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Network, X } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-icon">
            <Network size={20} />
          </span>

          <span>
            TMA<span className="accent">.lab</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className={`nav-links${menuOpen ? ' open' : ''}`}>
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/projects" onClick={closeMenu}>
            Projects
          </NavLink>

          <NavLink to="/writeups" onClick={closeMenu}>
            CTF Write-ups
          </NavLink>

          {/*<NavLink to="/k-youth" onClick={closeMenu}>
            K-Youth
          </NavLink>*/}

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>
        </div>
      </nav>
    </header>
  )
}