import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import './MobileMenu.css';

function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
    return () => document.body.classList.remove('menu-open');
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    const handleResize = () => {
      if (window.innerWidth > 1100 && isOpen) onClose();
    };
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, onClose]);

  const ArrowIcon = () => (
    <svg className="mobile-link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14"/>
      <path d="m12 5 7 7-7 7"/>
    </svg>
  );

  return (
    <div className={`mobile-menu${isOpen ? ' active' : ''}`}>
      <div className="mobile-menu-backdrop" onClick={onClose}></div>
      <div className="mobile-menu-panel">
        <div className="mobile-menu-header">
          <div className="mobile-menu-label">Navigation</div>
        </div>
        <ul className="mobile-menu-nav">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} onClick={onClose} end>
              Home <ArrowIcon />
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''} onClick={onClose}>
              About <ArrowIcon />
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className={({ isActive }) => isActive ? 'active' : ''} onClick={onClose}>
              Events &amp; Services <ArrowIcon />
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''} onClick={onClose}>
              Contact <ArrowIcon />
            </NavLink>
          </li>
        </ul>
        <div className="mobile-menu-footer">
          <p>Event planning &amp; coordination across the UK.</p>
          <p style={{ marginTop: '12px' }}><a href="mailto:lglimes1528@gmail.com">lglimes1528@gmail.com</a></p>
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;
