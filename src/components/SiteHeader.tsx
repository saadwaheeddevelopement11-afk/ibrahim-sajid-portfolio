import { useState } from 'react'
import { Link } from 'react-router-dom'

type SiteHeaderProps = {
  tone?: 'default' | 'on-dark'
}

export function SiteHeader({ tone = 'default' }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className={`site-header${open ? ' is-open' : ''}${tone === 'on-dark' ? ' on-dark' : ''}`}>
      <div className="header-bar">
        <Link to="/" className="brand" onClick={closeMenu}>
          Ibrahim Sajid
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-nav" className="site-nav" aria-label="Primary">
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
        </nav>
      </div>
    </header>
  )
}
