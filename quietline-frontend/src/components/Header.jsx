/*
 * Header.jsx
 * The purple bar at the top of every page, with the Quietline name
 * and a menu that links to each page.
 *
 * Written with help from Claude (Anthropic).
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
  // true when the menu is open, false when it's closed
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-indigo-200">
      <div className="mx-auto flex max-w-md items-center justify-between p-3">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl"
          aria-label="Open menu"
        >
          ☰
        </button>
        <Link to="/" className="text-xl italic">Quietline</Link>
      </div>

      {/* The menu only shows when menuOpen is true */}
      {menuOpen && (
        <nav className="mx-auto flex max-w-md flex-col gap-2 p-3">
          <Link to="/" onClick={() => setMenuOpen(false)}>Book a Table</Link>
          <Link to="/my-reservations" onClick={() => setMenuOpen(false)}>My Reservations</Link>
          <Link to="/staff" onClick={() => setMenuOpen(false)}>Staff</Link>
        </nav>
      )}
    </header>
  )
}

export default Header
