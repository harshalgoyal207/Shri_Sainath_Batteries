import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import './LegalPages.css';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="legal-header">
        <Link to="/" className="back-btn">
          <FaArrowLeft /> Back to Home
        </Link>
        <h1>Privacy Policy</h1>
        <p>Last Updated: May 2026</p>
      </div>

      <div className="legal-content">
        <section>
          <h2>1. Information We Collect</h2>
          <p>We collect information that you provide directly to us when you fill out our "Quick Enquiry" form, including your name, phone number, and product interests.</p>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to respond to your enquiries, provide customer support, and send you information about our products and services. We do not sell your personal information to third parties.</p>
        </section>

        <section>
          <h2>3. Data Security</h2>
          <p>We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information.</p>
        </section>

        <section>
          <h2>4. Cookies</h2>
          <p>Our website uses cookies to enhance your browsing experience and analyze site traffic. You can choose to disable cookies through your browser settings.</p>
        </section>

        <section>
          <h2>5. Contact Us</h2>
          <p>If you have any questions regarding this privacy policy, you may contact us at info@shreesainathbatteries.com.</p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
