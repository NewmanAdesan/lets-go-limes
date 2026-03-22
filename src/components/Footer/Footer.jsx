import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">LG</div>
              <div className="footer-logo-text">LETS GO <span>LIMES</span></div>
            </div>
            <p>Event planning and coordination for weddings, corporate functions, schools and community celebrations across the UK.</p>
          </div>
          <div className="footer-col">
            <h4>Navigate</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Events &amp; Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Get in Touch</h4>
            <ul>
              <li><a href="mailto:lglimes1528@gmail.com">lglimes1528@gmail.com</a></li>
              <li><a href="tel:+447418639356">+44 7418 639356</a></li>
              <li><a href="#">Company No. 16499139</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 LETS GO LIMES LTD. All rights reserved.</p>
          <a href="mailto:lglimes1528@gmail.com">lglimes1528@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
