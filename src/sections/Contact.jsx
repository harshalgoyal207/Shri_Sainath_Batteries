import React, { useState } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const phoneNumber = "919039813822";
    const text = `*Quick Enquiry - Shree Sainath Batteries*%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Interest:* ${formData.interest}%0A*Message:* ${formData.message}`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <span className="subtitle">Get In Touch</span>
          <h2>Connect with Our <span className="text-gradient">Experts</span></h2>
          <p>Have questions about power backup or solar? We're here to help you choose the best solution for your needs.</p>
          
          <div className="info-list">
            <div className="info-item">
              <div className="info-icon"><FaMapMarkerAlt /></div>
              <div>
                <h4>Our Location</h4>
                <p>KK Gupta Ke Bagal Se, Mill Area Road, Morena, MP – 476001</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon"><FaPhoneAlt /></div>
              <div>
                <h4>Call Us</h4>
                <p>+91 90398 13822</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon"><FaEnvelope /></div>
              <div>
                <h4>Email Us</h4>
                <p>info@shreesainathbatteries.com</p>
              </div>
            </div>
          </div>

          <div className="social-cta">
            <a href="https://wa.me/919039813822" className="cta-btn whatsapp">
              <FaWhatsapp /> Chat on WhatsApp
            </a>
            <a href="tel:+919039813822" className="cta-btn call">
              <FaPhoneAlt /> Call Now
            </a>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <form className="contact-form glass" onSubmit={handleSubmit}>
            <h3>Quick Enquiry</h3>
            <div className="form-group">
              <input 
                type="text" 
                name="name"
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <input 
                type="tel" 
                name="phone"
                placeholder="Phone Number" 
                value={formData.phone}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <select 
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                required
              >
                <option value="">Select Product Interest</option>
                <option value="Solar Panels">Solar Panels</option>
                <option value="Inverters">Inverters</option>
                <option value="Batteries">Batteries</option>
                <option value="Service/Maintenance">Service/Maintenance</option>
              </select>
            </div>
            <div className="form-group">
              <textarea 
                name="message"
                placeholder="Your Message" 
                rows="4"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="btn-primary w-full">Send Inquiry</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
