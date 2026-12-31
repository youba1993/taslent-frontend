import React, { useState } from 'react'
import { links } from '../../data/navLinks';
import './navbarStyles.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [clicked, setClicked] = useState(false);
    const closeMenu = () => setClicked(false);
    return (
        <nav className='navbarItems'>
            <Link className='navbar-logo' to='/' onClick={closeMenu}><h1>ⵜⴰⵙⵍⴻⵏⵜ</h1></Link>
            <button
                type='button'
                className='menu-icons'
                aria-label={clicked ? 'Fermer le menu' : 'Ouvrir le menu'}
                aria-expanded={clicked}
                onClick={() => setClicked(!clicked)}
            >
                <i className={clicked ? 'fas  fa-times' : 'fas  fa-bars'}></i>
            </button>

            <ul className={clicked ? "navbar-menu active" : "navbar-menu"}>
                {links.map((item, index) => (
                    <li key={index}>
                        <Link className={item.cName} to={item.url} onClick={closeMenu}>
                            <i className={item.icon}></i>
                            {item.title}
                        </Link>
                    </li>
                ))}

            </ul>
        </nav>
    )
}

export default Navbar