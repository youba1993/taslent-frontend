import React, { useState } from 'react';
import { navigationLinks } from '../../data/navigation';
import './Navbar.css';
import { Link } from 'react-router-dom';

/** Main menu, shown as a drop-down on narrow screens. */
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <nav className="navbarItems">
      <Link className="navbar-logo" to="/" onClick={closeMenu}>
        <h1>ⵜⴰⵙⵍⴻⵏⵜ</h1>
      </Link>
      <button
        type="button"
        className="menu-icons"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <i className={menuOpen ? 'fas  fa-times' : 'fas  fa-bars'}></i>
      </button>

      <ul className={menuOpen ? 'navbar-menu active' : 'navbar-menu'}>
        {navigationLinks.map((item) => (
          <li key={item.url}>
            <Link className="nav-links" to={item.url} onClick={closeMenu}>
              <i className={item.icon}></i>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
