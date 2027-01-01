import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Network, X } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [creativeOpen, setCreativeOpen] = useState(false)
  const { pathname } = useLocation()

  const closeMenu = () => {
    setMenuOpen(false)
    setCreativeOpen(false)
  }

  const creativeActive =
    pathname.startsWith('/photography') ||
    pathname.startsWith('/novel-writing')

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

          <div
            className={`nav-creative${creativeOpen ? ' open' : ''}`}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setCreativeOpen(false)
              }
            }}  
          >
            <button
              type="button"
              className={`nav-creative-toggle${creativeActive ? ' active' : ''}`}
              aria-expanded={creativeOpen}
              onClick={() => setCreativeOpen((open) => !open)}
            >
              Creative
            </button>

            <div className="nav-creative-menu">
              <NavLink to="/photography" onClick={closeMenu}>
                Photography
              </NavLink>

              <NavLink to="/novel-writing" onClick={closeMenu}>
                Novel writing
              </NavLink>
            </div>
          </div>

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