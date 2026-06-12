import React from 'react';
import { 
  FaBatteryFull, 
  FaBolt, 
  FaSolarPanel, 
  FaCar, 
  FaShieldAlt, 
  FaHandshake,
  FaCheckCircle
} from 'react-icons/fa';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const pillars = [
    {
      title: "Authorized Battery Dealer",
      icon: <FaBatteryFull />,
      desc: "Recognized as the best battery shop in Morena. We stock a comprehensive range of premium home, commercial, and industrial batteries directly from leading brands.",
      badge: "Market Leader"
    },
    {
      title: "Premium Inverters Hub",
      icon: <FaBolt />,
      desc: "The premier inverter shop in Morena. We are authorized partners for pure sine wave inverters from Luminous, Microtek, and Livguard, ensuring silent and efficient backup.",
      badge: "Authorized Partner"
    },
    {
      title: "Automotive Battery Experts",
      icon: <FaCar />,
      desc: "Morena's elite car battery, bike battery, and tractor battery shop. Authorized dealer for Exide, Amaron, SF Sonic, and Tata Green with free doorstep installation.",
      badge: "Instant Fitting"
    },
    {
      title: "Rooftop Solar Solutions",
      icon: <FaSolarPanel />,
      desc: "Your trusted solar panel shop in Morena. End-to-end solar configurations, customized rooftop structural mounting, and seamless government net-metering support.",
      badge: "Clean Energy"
    },
    {
      title: "Heavy-Duty AC Stabilizers",
      icon: <FaShieldAlt />,
      desc: "The absolute best AC stabilizer shop in Morena. Supplying authentic Blue Bird and Luminous digital stabilizers with intelligent high/low voltage cut-off.",
      badge: "100% Protection"
    },
    {
      title: "Wholesale & Distributor Rates",
      icon: <FaHandshake />,
      desc: "Leading battery wholesaler, dealer, and distributor in Morena. Providing bulk rates, tax-invoice compliance, and paperless brand warranties for all orders.",
      badge: "Best Pricing"
    }
  ];

  return (
    <section className="why-choose-us section-padding" id="why-us">
      <div className="section-header">
        <span className="subtitle">Authorized Energy Hub</span>
        <h2>Why Choose <span className="text-gradient">Shree Sainath Batteries</span></h2>
        <p className="header-desc">
          We are Morena's most trusted, highly-rated energy and power provider. Discover the standards that make us the preferred partner for residential and commercial customers.
        </p>
      </div>

      <div className="pillars-grid">
        {pillars.map((pillar, idx) => (
          <div key={idx} className="pillar-card">
            <div className="pillar-glow"></div>
            <div className="pillar-header">
              <span className="pillar-icon">{pillar.icon}</span>
              <span className="pillar-badge">{pillar.badge}</span>
            </div>
            <h3>{pillar.title}</h3>
            <p>{pillar.desc}</p>
            <div className="card-footer">
              <span className="footer-check"><FaCheckCircle /> 100% Genuine Products</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
