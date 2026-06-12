import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/919039813822"
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with us on WhatsApp"
    >
      <div className="floating-wa-icon">
        <FaWhatsapp />
      </div>
      <div className="floating-wa-text">Chat with us</div>
    </a>
  );
};

export default FloatingWhatsApp;
