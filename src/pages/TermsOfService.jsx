import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import './LegalPages.css';

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="legal-page">
      <div className="legal-header">
        <Link to="/" className="back-btn">
          <FaArrowLeft /> Back to Home
        </Link>
        <h1>Terms of Service</h1>
        <p>Last Updated: May 2026</p>
      </div>

      <div className="legal-content">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using the Shri Sainath Batteries website, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
        </section>

        <section>
          <h2>2. Use of Website</h2>
          <p>The content on this website is for your general information and use only. It is subject to change without notice. Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offense.</p>
        </section>

        <section>
          <h2>3. Product Information</h2>
          <p>While we strive to provide accurate product information, we do not warrant that product descriptions or other content are accurate, complete, reliable, current, or error-free.</p>
        </section>

        <section>
          <h2>4. Financing Terms</h2>
          <p>The "0% Down Payment" finance offers are subject to credit approval and terms provided by our financing partners. Please visit our showroom for full details and eligibility requirements.</p>
        </section>

        <section>
          <h2>5. Limitation of Liability</h2>
          <p>Shri Sainath Batteries shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use this website or our services.</p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;
