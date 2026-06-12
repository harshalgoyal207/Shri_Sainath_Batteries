import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

const logoImg = "https://res.cloudinary.com/dd6qs8ate/image/upload/q_auto/f_auto/v1779132233/logobattery_er6ypl.jpg";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">
            <img src={logoImg} alt="Shree Sainath Batteries" className="footer-logo-img" />
            <div className="logo-text">
              <span className="logo-main">SHREE SAINATH</span>
              <span className="logo-sub">BATTERIES</span>
            </div>
          </div>
          <p>Providing premium energy solutions with trust and reliability since 2004. Your partner for a brighter, powered-up future.</p>
        </div>

        <div className="footer-links">
          <h4>Our Products</h4>
          <ul>
            <li><a href="#products">Solar Panels & Kits</a></li>
            <li><a href="#products">Inverter & UPS Batteries</a></li>
            <li><a href="#products">Car & Bike Batteries</a></li>
            <li><a href="#products">E-Rickshaw Batteries</a></li>
            <li><a href="#products">Home & Commercial Inverters</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Service Locations</h4>
          <ul>
            <li><Link to="/battery-shop-in-gwalior">Battery Shop in Gwalior</Link></li>
            <li><Link to="/solar-panel-in-ambah">Solar Dealer in Ambah</Link></li>
            <li><Link to="/inverter-dealer-in-banmore">Inverter Shop in Banmore</Link></li>
            <li><Link to="/ac-stabilizer-in-sabalgarh">AC Stabilizer in Sabalgarh</Link></li>
            <li><Link to="/automotive-battery-in-joura">Automotive Battery in Joura</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect With Us</h4>
          <div className="social-links">
            <a href="https://www.facebook.com/share/18NkjzYgSa/" target="_blank" rel="noreferrer"><FaFacebook /></a>
            <a href="https://www.instagram.com/shri_sainath_batteries?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://wa.me/919039813822" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
          </div>
        </div>

        <div className="footer-location">
          <h4>Visit Our Showroom</h4>
          <p>KK Gupta Ke Bagal Se, Mill Area Road, Morena, Madhya Pradesh – 476001</p>
          <a href="https://maps.app.goo.gl/oNXABWHTYL4fE4hr5" target="_blank" rel="noreferrer" className="footer-map-btn">
             Get Directions
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Shree Sainath Batteries. All Rights Reserved.</p>
        <div className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
