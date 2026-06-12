import React, { useState, useEffect } from 'react';
import { FaTools, FaBatteryFull, FaSolarPanel, FaHeadset, FaBolt, FaHome, FaTimes, FaCheckCircle } from 'react-icons/fa';
import './Services.css';

const services = [
  { 
    title: 'Battery Installation', 
    icon: <FaBatteryFull />, 
    desc: 'Expert Battery Installation Morena of all types of automotive and industrial batteries.',
    fullDesc: "We ensure your power source is perfectly integrated for maximum performance.",
    points: [
      'Professional onsite Battery Replacement Morena by certified technicians',
      'Full health check and initial charging of new batteries',
      'Expert terminal cleaning and cabling for efficiency',
      'Old battery disposal and recycling support'
    ]
  },
  { 
    title: 'Inverter Setup', 
    icon: <FaBolt />, 
    desc: 'Safe and efficient Inverter Installation Morena for home UPS and industrial inverters.',
    fullDesc: "Advanced setup for a seamless power backup experience during power cuts.",
    points: [
      'Pure sine wave inverter configuration for sensitive electronics',
      'Intelligent battery bank integration for longer backup',
      'Load distribution management to prevent overloads',
      'Safety testing and automatic changeover verification'
    ]
  },
  { 
    title: 'Solar Installation', 
    icon: <FaSolarPanel />, 
    desc: 'Complete end-to-end Solar Installation Morena and grid integration.',
    fullDesc: "Harness the power of the sun with our professional rooftop solutions.",
    points: [
      'Detailed rooftop site analysis for optimal panel placement',
      'High-efficiency panel mounting and structural anchoring',
      'Net-metering support and grid connectivity services',
      'Complete wiring and surge protection installation'
    ]
  },
  { 
    title: 'Maintenance Support', 
    icon: <FaTools />, 
    desc: 'Regular maintenance and health checks for your energy systems.',
    fullDesc: "Keep your systems running like new with our periodic maintenance plans.",
    points: [
      'Scheduled battery water topping and terminal cleaning',
      'Inverter performance auditing and efficiency testing',
      'Corrosion protection for long-term reliability',
      'Proactive part replacement for uninterrupted power'
    ]
  },
  { 
    title: 'Home Power Solutions', 
    icon: <FaHome />, 
    desc: 'Tailored Power Backup Solutions Morena for residential properties.',
    fullDesc: "Custom energy plans designed specifically for your household requirements.",
    points: [
      'Expert load calculation for customized backup sizing',
      'Energy-efficient inverter and battery pairing',
      'Automatic changeover switch installation',
      'Space-saving and aesthetic installation designs'
    ]
  },
  { 
    title: '24/7 Support', 
    icon: <FaHeadset />, 
    desc: 'Dedicated customer support for all your power-related queries.',
    fullDesc: "We are always here when you need us most, day or night.",
    points: [
      'Dedicated helpdesk for quick complaint registration',
      'Priority onsite service visits for urgent repairs',
      'Expert technical guidance via phone or video call',
      'Real-time tracking of service requests'
    ]
  },
];

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    if (selectedService) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [selectedService]);

  return (
    <section className="services section-padding" id="services">
      <div className="section-header">
        <span className="subtitle">Expert Support</span>
        <h2>Our Premium <span className="text-gradient">Services</span></h2>
        <p>Comprehensive energy solutions and support to keep your life powered up.</p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="service-card" 
            onClick={() => setSelectedService(service)}
          >
            <div className="service-icon-box">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <div className="service-hover-indicator"></div>
          </div>
        ))}
      </div>

      {selectedService && (
        <div className="service-modal-overlay" onClick={() => setSelectedService(null)} data-lenis-prevent>
          <div className="service-modal-card" onClick={e => e.stopPropagation()}>
            <button className="service-modal-close" onClick={() => setSelectedService(null)}>
              <FaTimes />
            </button>
            <div className="service-modal-content">
              <div className="service-modal-icon">
                {selectedService.icon}
              </div>
              <h3>{selectedService.title}</h3>
              <p className="service-modal-full-desc">{selectedService.fullDesc}</p>
              
              <ul className="service-points">
                {selectedService.points.map((point, i) => (
                  <li key={i}>
                    <FaCheckCircle className="point-icon" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="service-modal-cta">
                <a href="tel:+919039813822" className="btn-primary">
                  Contact Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
