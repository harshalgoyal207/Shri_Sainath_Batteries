import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaWhatsapp, FaFacebook, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa';
import './Navbar.css';

const logoImg = "https://res.cloudinary.com/dd6qs8ate/image/upload/q_auto/f_auto/v1779132233/logobattery_er6ypl.jpg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="top-announcement">
        <div className="announcement-content">
          <span className="finance-tag">Limited Time Offer:</span> 0% Down Payment Finance Available on all products!
        </div>
      </div>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <Link to="/" className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src={logoImg} alt="Shree Sainath Batteries" className="nav-logo-img" />
            <div className="logo-text">
              <div className="logo-main">SHREE SAINATH</div>
              <div className="logo-sub">BATTERIES</div>
            </div>
          </Link>

          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <a href="/#products" onClick={() => setMobileMenuOpen(false)}>We Sell</a>
            <Link to="/products" onClick={() => setMobileMenuOpen(false)}>Products</Link>
            <a href="/#solar" onClick={() => setMobileMenuOpen(false)}>Solar</a>
            <a href="/#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="/#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
          </div>

          <div className="nav-actions">
            <div className="nav-buttons">
              <a href="https://www.facebook.com/share/18NkjzYgSa/" target="_blank" rel="noreferrer" className="nav-pill-btn facebook" title="Facebook">
                <FaFacebook />
              </a>
              <a href="https://www.instagram.com/shri_sainath_batteries?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" className="nav-pill-btn instagram" title="Instagram">
                <FaInstagram />
              </a>
              <a href="https://wa.me/919039813822" className="nav-pill-btn whatsapp" title="Chat on WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="tel:+919039813822" className="nav-pill-btn call" title="Call Now">
                <FaPhoneAlt />
              </a>
              <a href="https://maps.app.goo.gl/oNXABWHTYL4fE4hr5" target="_blank" rel="noreferrer" className="nav-pill-btn direction" title="Get Direction">
                <FaMapMarkerAlt />
              </a>
            </div>

            <div className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <div className={`bar ${mobileMenuOpen ? 'open' : ''}`}></div>
              <div className={`bar ${mobileMenuOpen ? 'open' : ''}`}></div>
              <div className={`bar ${mobileMenuOpen ? 'open' : ''}`}></div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
