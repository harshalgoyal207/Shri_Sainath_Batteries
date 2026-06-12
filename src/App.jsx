import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import LocationLandingPage from './pages/LocationLandingPage';
import BrandLandingPage from './pages/BrandLandingPage';
import Blog from './pages/Blog';
import CatalogPage from './pages/CatalogPage';

import './App.css';


// Scroll to top or scroll to target hash on route change
const ScrollToTop = ({ lenisRef }) => {
  const location = useLocation();
  
  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target && lenisRef.current) {
        setTimeout(() => {
          lenisRef.current.scrollTo(target, { immediate: false, duration: 1.5 });
        }, 150);
      }
    } else {
      window.scrollTo(0, 0);
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
    }
  }, [location, lenisRef]);
  
  return null;
};

function App() {
  const scrollContainerRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Smooth Scroll (Lenis)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Custom Cursor Glow
    const cursorGlow = document.getElementById('cursor-glow');
    const handleMouseMove = (e) => {
      if (cursorGlow) {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Smooth scroll to anchors (handles both #hash and /#hash)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (window.location.pathname === '/') {
        if (href?.startsWith('#') || href?.startsWith('/#')) {
          const hash = href.startsWith('/#') ? href.substring(1) : href;
          const target = document.querySelector(hash);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target);
          }
        }
      }
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      lenis.destroy();
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <Router>
      <ScrollToTop lenisRef={lenisRef} />
      <div ref={scrollContainerRef} className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<CatalogPage />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
            
            {/* Category SEO Pages */}
            <Route path="/battery-shop-in-:city" element={<LocationLandingPage category="battery-shop" />} />
            <Route path="/solar-panel-shop-in-:city" element={<LocationLandingPage category="solar-panel-shop" />} />
            <Route path="/inverter-shop-in-:city" element={<LocationLandingPage category="inverter-shop" />} />
            <Route path="/ac-stabilizer-shop-in-:city" element={<LocationLandingPage category="ac-stabilizer-shop" />} />
            <Route path="/automotive-battery-shop-in-:city" element={<LocationLandingPage category="automotive-battery-shop" />} />
            
            {/* Brand SEO Pages */}
            <Route path="/luminous-dealer-in-:city" element={<BrandLandingPage brand="luminous" />} />
            <Route path="/microtek-dealer-in-:city" element={<BrandLandingPage brand="microtek" />} />
            <Route path="/exide-battery-dealer-in-:city" element={<BrandLandingPage brand="exide" />} />
            <Route path="/amaron-battery-dealer-in-:city" element={<BrandLandingPage brand="amaron" />} />
            <Route path="/blue-bird-dealer-in-:city" element={<BrandLandingPage brand="blue-bird" />} />

            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Blog />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Mobile Sticky CTA */}
        <div className="mobile-sticky-cta">
          <a href="tel:+919039813822" className="m-cta call">
            <FaPhoneAlt />
            <span>Call Now</span>
          </a>
          <a href="https://wa.me/919039813822" className="m-cta wa">
            <FaWhatsapp />
            <span>WhatsApp</span>
          </a>
          <a href="https://maps.app.goo.gl/oNXABWHTYL4fE4hr5" target="_blank" rel="noreferrer" className="m-cta quote">
            <FaMapMarkerAlt />
            <span>Locate Us</span>
          </a>
        </div>

        {/* Custom Cursor Glow */}
        <div className="cursor-glow" id="cursor-glow"></div>
      </div>
    </Router>
  );
}

export default App;
