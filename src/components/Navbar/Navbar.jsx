import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ isMenuOpen, toggleMenu }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <Link to="/" className="nav-logo">
        <div className="nav-logo-icon"><span>LG</span></div>
        <div className="nav-logo-text">LETS GO <span>LIMES</span></div>
      </Link>
      <ul className="nav-links">
        <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} end>Home</NavLink></li>
        <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>About</NavLink></li>
        <li><NavLink to="/services" className={({ isActive }) => isActive ? 'active' : ''}>Events &amp; Services</NavLink></li>
        <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>Contact</NavLink></li>
      </ul>
      <button
        className={`nav-toggle${isMenuOpen ? ' active' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <div className="nav-toggle-lines"><span></span><span></span><span></span></div>
      </button>
    </nav>
  );
}

export default Navbar;
