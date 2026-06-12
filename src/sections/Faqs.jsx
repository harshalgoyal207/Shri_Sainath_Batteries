import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './Faqs.css';

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      q: "Which is the best battery shop in Morena for retail and wholesale?",
      a: "Shree Sainath Batteries is widely recognized as the best battery shop in Morena. With over 20 years of trusted local presence, we are a leading battery dealer, distributor, and wholesaler, providing original batteries for houses, shops, and vehicles at factory rates. We guarantee 100% genuine products directly from official manufacturers."
    },
    {
      q: "Where can I find the best inverter shop in Morena for Luminous & Microtek inverters?",
      a: "Shree Sainath Batteries is the premier inverter shop in Morena and the absolute best Luminous shop in Morena. We stock an extensive collection of Luminous, Microtek, and Livguard pure sine wave inverters, alongside high-discharge home UPS batteries that provide complete, noise-free electrical backup during sudden power cuts."
    },
    {
      q: "Who is the best car battery, bike battery, or tractor battery shop in Morena?",
      a: "For all your automotive requirements, Shree Sainath Batteries is the top Vehicle Battery Shop Morena. We are direct dealers for Exide, Amaron, SF Sonic, and Tata Green. Whether you need an Exide Automotive Battery Morena or an Amaron Car Battery Morena, we provide instant paperless warranty claims, free doorstep installation, and the best exchange value for your old batteries."
    },
    {
      q: "Which is the best solar panel shop in Morena for residential rooftops?",
      a: "We are the best solar panel shop in Morena, specializing in complete grid-tie and off-grid solar systems. We guide you through rooftop site analysis, structural fabrication, top-efficiency solar panel mounting (mono/poly-crystalline), and net metering documentation to help you reduce your electricity bill up to 90%."
    },
    {
      q: "Where is the best AC stabilizer shop in Morena to protect home electronics?",
      a: "Shree Sainath Batteries serves as the best AC stabilizer shop in Morena. We are direct distributors for Blue Bird and Luminous digital automatic voltage stabilizers. If you are looking for a Blue Bird Dealer Morena, our stabilizers feature intelligent time delay and high/low voltage cut-off to protect your home appliances."
    },
    {
      q: "Why choose Shree Sainath Batteries as your battery distributor, dealer, or wholesaler in Morena?",
      a: "Choosing Shree Sainath Batteries means you get: 1) Certified factory-fresh products, 2) Wholesale dealer-direct prices (Best Battery Wholesaler In Morena), 3) Free home delivery and quick installation, 4) Immediate on-site warranty solutions without any long processing delays. We are your top Battery Store In Morena and Battery Near Me Morena choice."
    }
  ];

  return (
    <section className="faqs-section section-padding" id="faq">
      <div className="section-header">
        <span className="subtitle">Common Questions</span>
        <h2>Frequently Asked <span className="text-gradient">Questions</span></h2>
        <p>Get answers to common queries regarding battery lifespan, solar rooftop setups, and inverter sizing in Morena.</p>
      </div>

      <div className="faq-accordion-list">
        {faqs.map((faq, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div 
              key={idx} 
              className={`faq-accordion-item ${isOpen ? 'active' : ''}`}
              onClick={() => toggleFAQ(idx)}
            >
              <div className="faq-question-box">
                <h4>{faq.q}</h4>
                <span className={`accordion-icon ${isOpen ? 'rotate' : ''}`}>
                  <FaChevronDown />
                </span>
              </div>
              <div className="faq-answer-box" style={{ maxHeight: isOpen ? '300px' : '0' }}>
                <div className="faq-answer-content">
                  <p>{faq.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faqs;
