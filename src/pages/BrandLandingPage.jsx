import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  FaCheckCircle, FaAward, FaTruck, FaTools, FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaStar
} from 'react-icons/fa';
import './LocationLandingPage.css'; // Reusing the same base CSS for layout consistency
import './BrandLandingPage.css';

// City definitions
const cityMap = {
  morena: "Morena",
  gwalior: "Gwalior",
  ambah: "Ambah",
  banmore: "Banmore",
  joura: "Joura",
  sabalgarh: "Sabalgarh"
};

const brandMap = {
  "luminous": {
    name: "Luminous",
    slug: "luminous",
    titlePattern: "India's #1 Best Luminous Battery For Home Use In {City}",
    h1Pattern: "<span class='text-gradient'>Luminous Dealer</span> in {City}",
    type: "Inverters, Batteries, and Solar Panels",
    desc: "Shree Sainath Batteries is the largest authorized Luminous dealer and distributor in {City}. We offer the complete range of Luminous home UPS, pure sine wave inverters, tubular batteries, and solar panels at wholesale prices. When you need a reliable Luminous inverter dealer in {City}, we provide genuine products with instant paperless warranty and free doorstep installation.",
    features: [
      "Authorized Luminous Distributor in {City}",
      "Complete Range of Luminous Eco Watt & Zelio Series",
      "Luminous RedCharge and Shakti Tubular Batteries",
      "Luminous Solar Panels and Off-Grid Systems",
      "Free Doorstep Delivery and Expert Setup",
      "Instant Luminous Warranty Claims Support"
    ],
    faqs: [
      {
        q: "Who is the authorized Luminous dealer in {City}?",
        a: "Shree Sainath Batteries is the premier authorized Luminous dealer and distributor serving {City}. We offer genuine Luminous inverters, batteries, and solar products at direct wholesale rates."
      },
      {
        q: "Does Luminous warranty cover on-site service in {City}?",
        a: "Yes! When you buy from Shree Sainath Batteries, you get direct paperless warranty. Luminous service engineers provide free on-site service at your home or business in {City}."
      },
      {
        q: "Which Luminous inverter is best for home use?",
        a: "The Luminous Zelio+ and Eco Volt NEO series are highly recommended for homes in {City} due to their pure sine wave output, digital display, and high efficiency."
      }
    ]
  },
  "microtek": {
    name: "Microtek",
    slug: "microtek",
    titlePattern: "Microtek Dealer & Distributor in {City} | Home Inverters",
    h1Pattern: "<span class='text-gradient'>Microtek Dealer</span> in {City}",
    type: "Inverters and Home UPS",
    desc: "Looking for an authorized Microtek dealer in {City}? Shree Sainath Batteries is your trusted partner for Microtek inverters and home UPS systems. Known for ruggedness and reliability, Microtek is India's most preferred brand for power backup. We supply Microtek Luxe, Super Power, and heavy-duty commercial UPS systems at factory direct prices in {City}.",
    features: [
      "Authorized Microtek Dealer in {City}",
      "Microtek Super Power & Luxe Pure Sine Wave Series",
      "High Capacity Commercial Microtek UPS",
      "Factory Direct Wholesale Rates",
      "Free Installation & Load Balancing",
      "Complete After-Sales Microtek Support"
    ],
    faqs: [
      {
        q: "Where can I buy a genuine Microtek inverter in {City}?",
        a: "Shree Sainath Batteries is the trusted authorized Microtek dealer in {City}. We stock all latest models of Microtek Home UPS and commercial inverters."
      },
      {
        q: "Why choose Microtek inverters for {City}?",
        a: "Microtek inverters are built with advanced micro-controller technology and handle {City}'s voltage fluctuations exceptionally well, ensuring long battery life and appliance safety."
      }
    ]
  },
  "exide": {
    name: "Exide",
    slug: "exide",
    titlePattern: "Top Battery Dealers Exide in {City} near me",
    h1Pattern: "<span class='text-gradient'>Exide Battery Dealer</span> in {City}",
    type: "Inverter, Car, and Commercial Batteries",
    desc: "Shree Sainath Batteries is the #1 Exide battery dealer and wholesaler in {City}. Exide is India's leading battery brand, offering unmatched durability and backup. We stock Exide InvaTubular, Exide Mileage car batteries, and commercial batteries. If you are searching for an 'Exide dealer in {City}' or 'Exide distributor in {City}', we guarantee 100% genuine products and zero-hassle warranty replacements.",
    features: [
      "Authorized Exide Battery Dealer & Distributor",
      "Exide InvaTubular & InvaMaster Series Stockist",
      "Exide Car, SUV, and Truck Batteries",
      "Free Doorstep Delivery & Fitting in {City}",
      "Highest Exchange Value for Old Scrap Batteries",
      "100% Paperless Warranty Processing"
    ],
    faqs: [
      {
        q: "Who is the best Exide dealer in {City}?",
        a: "Shree Sainath Batteries is the largest authorized Exide dealer in {City}, offering the entire range of Exide inverter, automotive, and solar batteries at wholesale prices."
      },
      {
        q: "How do I claim Exide battery warranty in {City}?",
        a: "Warranty claiming is effortless with us. Since we are authorized dealers, we process Exide paperless warranties instantly at our shop or provide on-site assistance across {City}."
      },
      {
        q: "Is Exide InvaTubular good for home inverters?",
        a: "Absolutely. Exide InvaTubular is the gold standard for home inverters in {City}. It is designed for deep cycling and can easily handle long and frequent power cuts."
      }
    ]
  },
  "amaron": {
    name: "Amaron",
    slug: "amaron",
    titlePattern: "Amaron Battery Dealer in {City} | Car & Inverter Batteries",
    h1Pattern: "<span class='text-gradient'>Amaron Battery Dealer</span> in {City}",
    type: "Automotive and Inverter Batteries",
    desc: "Experience long-lasting power with Amaron. Shree Sainath Batteries is the premier Amaron battery dealer in {City}. Renowned for their zero-maintenance silver alloys technology, Amaron batteries offer superior lifespan. Whether you need an Amaron car battery or an Amaron inverter battery in {City}, we provide genuine factory-sealed products with free home delivery and installation.",
    features: [
      "Authorized Amaron Battery Dealer in {City}",
      "Amaron Current & Amaron Tall Tubular Inverter Batteries",
      "Amaron Pro, Flo, and Go Car Batteries",
      "Zero Maintenance Silver Alloy Technology",
      "Free Installation & Alternator Check in {City}",
      "Instant Brand Warranty Registration"
    ],
    faqs: [
      {
        q: "Where is the Amaron battery agency in {City}?",
        a: "Shree Sainath Batteries serves as the authorized Amaron dealer and stockist in {City}, offering direct wholesale rates on all Amaron products."
      },
      {
        q: "Are Amaron batteries truly maintenance-free?",
        a: "Yes, Amaron automotive batteries use patented SilvenX alloy technology, making them completely maintenance-free with zero water topping required for their entire lifespan."
      }
    ]
  },
  "blue-bird": {
    name: "Blue Bird",
    slug: "blue-bird",
    titlePattern: "Blue Bird Stabilizer Dealer in {City} | AC & Mainline",
    h1Pattern: "<span class='text-gradient'>Blue Bird Dealer</span> in {City}",
    type: "Voltage Stabilizers",
    desc: "Protect your expensive appliances with Blue Bird stabilizers. Shree Sainath Batteries is the authorized Blue Bird stabilizer dealer in {City}. We supply 100% copper-wound digital stabilizers for Air Conditioners, Refrigerators, and entire homes (Mainline). If you are facing severe voltage fluctuations in {City}, our Blue Bird stabilizers offer the ultimate protection with smart time delay and high/low voltage cut-offs.",
    features: [
      "Authorized Blue Bird Stabilizer Dealer in {City}",
      "100% Copper Wound Heavy Duty Transformers",
      "Digital AC Stabilizers (1 Ton to 2.5 Ton)",
      "Mainline Stabilizers for Complete Home Protection",
      "Smart Time Delay Technology",
      "Factory Direct Replacement Warranty"
    ],
    faqs: [
      {
        q: "Who sells Blue Bird stabilizers in {City}?",
        a: "Shree Sainath Batteries is the official authorized dealer for Blue Bird stabilizers in {City}, offering the best prices and full warranty support."
      },
      {
        q: "Why do I need a Blue Bird stabilizer for my AC in {City}?",
        a: "Grid voltage in {City} can fluctuate wildly. Blue Bird stabilizers provide stable output and feature an intelligent time delay system that protects your AC compressor from burning out during sudden power resumptions."
      }
    ]
  }
};

const BrandLandingPage = ({ brand: propBrand }) => {
  const { city } = useParams();
  const navigate = useNavigate();

  const activeCityKey = city ? city.toLowerCase() : "morena";
  const activeBrandKey = propBrand ? propBrand.toLowerCase() : "luminous";

  const cityName = cityMap[activeCityKey] || "Morena";
  const brandData = brandMap[activeBrandKey];

  useEffect(() => {
    if (!brandData) {
      navigate('/');
    }
  }, [brandData, navigate]);

  if (!brandData) return null;

  const pageTitle = brandData.titlePattern.replace(/{City}/g, cityName);
  const pageH1 = brandData.h1Pattern.replace(/{City}/g, cityName);
  const pageDesc = brandData.desc.replace(/{City}/g, cityName);
  const formattedFeatures = brandData.features.map(f => f.replace(/{City}/g, cityName));
  const formattedFaqs = brandData.faqs.map(faq => ({
    q: faq.q.replace(/{City}/g, cityName),
    a: faq.a.replace(/{City}/g, cityName)
  }));

  let urlPrefix = "";
  if (activeBrandKey === "luminous" || activeBrandKey === "microtek" || activeBrandKey === "blue-bird") {
    urlPrefix = `${activeBrandKey}-dealer`;
  } else {
    urlPrefix = `${activeBrandKey}-battery-dealer`;
  }
  const canonicalUrl = `https://shreesainathbatteries.com/${urlPrefix}-in-${activeCityKey}`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Shree Sainath Batteries",
    "image": "https://shreesainathbatteries.com/favicon.jpeg",
    "telephone": "+919039813822",
    "url": canonicalUrl,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "KK Gupta Ke Bagal Se, Mill Area Road, Morena",
      "addressLocality": "Morena",
      "addressRegion": "Madhya Pradesh",
      "postalCode": "476001",
      "addressCountry": "IN"
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": cityName },
      { "@type": "AdministrativeArea", "name": "Morena" }
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://shreesainathbatteries.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": `${brandData.name} Dealer in ${cityName}`,
        "item": canonicalUrl
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": formattedFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeCityKey, activeBrandKey]);

  return (
    <div className="local-landing-page brand-landing-page">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* Brand Hero */}
      <section className="local-hero brand-hero">
        <div className="local-hero-bg">
          <div className="local-glow g1"></div>
          <div className="local-glow g2"></div>
        </div>
        <div className="local-hero-container">
          <div className="local-hero-content">
            <div className="local-badge-row">
              <span className="local-badge"><FaAward /> Authorized {brandData.name} Partner</span>
              <span className="local-badge"><FaMapMarkerAlt /> Serving {cityName}</span>
            </div>
            <h1 dangerouslySetInnerHTML={{ __html: pageH1 }}></h1>
            <p className="local-hero-desc">{pageDesc}</p>
            
            <div className="local-hero-ctas">
              <a href="tel:+919039813822" className="btn-primary"><FaPhoneAlt /> Contact Dealership</a>
              <a href={`https://wa.me/919039813822?text=Hi,%20I'm%20looking%20for%20${brandData.name}%20products%20in%20${cityName}`} target="_blank" rel="noreferrer" className="btn-secondary whatsapp-btn"><FaWhatsapp /> Get {brandData.name} Price List</a>
            </div>
          </div>
          <div className="local-hero-visual">
            <div className="visual-card glass brand-visual-card">
              <div className="brand-logo-mockup">{brandData.name}</div>
              <h3>100% Genuine {brandData.name}</h3>
              <p>Specializing in {brandData.type}. Factory direct supply with official paperless warranty support.</p>
              <div className="trust-stars">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                <span>4.9/5 Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Features Section */}
      <section className="local-features-section section-padding">
        <div className="section-header">
          <span className="subtitle">Why Buy From Us?</span>
          <h2>Certified <span className="text-gradient">{brandData.name} Distributor</span></h2>
          <p>We are {cityName}'s leading supplier for {brandData.name} products, trusted by thousands of customers.</p>
        </div>

        <div className="local-features-grid">
          {formattedFeatures.map((feature, idx) => (
            <div key={idx} className="local-feature-card">
              <span className="feature-check-icon"><FaCheckCircle /></span>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Deep Dive Content */}
      <section className="seo-content-section section-padding">
        <div className="seo-content-container">
          <h2>Ultimate Guide to {brandData.name} Products in {cityName}</h2>
          <p>
            As the top <strong>{brandData.name} dealer in {cityName}</strong>, Shree Sainath Batteries ensures you get the most authentic products at unbeatable wholesale prices. 
            We bypass middlemen to bring factory-fresh inventory directly to your doorstep. From residential power setups to heavy commercial requirements, our experts help you choose the right {brandData.name} model.
          </p>
          <div className="seo-text-grid">
            <div className="seo-text-box">
              <FaCheckCircle className="seo-icon" />
              <h3>Guaranteed Authenticity</h3>
              <p>Buying electronics from unauthorized vendors can void warranties. By purchasing through our authorized {brandData.name} dealership in {cityName}, you are guaranteed 100% genuine products with full manufacturer backup.</p>
            </div>
            <div className="seo-text-box">
              <FaTruck className="seo-icon" />
              <h3>Free Express Delivery</h3>
              <p>We understand that power cuts wait for no one. That is why we offer rapid, free delivery and professional installation of your {brandData.name} products anywhere within {cityName} and its immediate outskirts.</p>
            </div>
            <div className="seo-text-box">
              <FaTools className="seo-icon" />
              <h3>Post-Sale Service</h3>
              <p>Our relationship does not end at the sale. As your dedicated {brandData.name} distributor, we offer priority post-sale support, instant warranty claims, and routine maintenance advice to maximize product life.</p>
            </div>
          </div>
          <p className="seo-closing-text">
            Upgrade your home or business with trusted {brandData.name} technology. Visit our main showroom or call our {cityName} helpline to get a personalized quote and expert consultation completely free of charge.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="local-faq-section section-padding">
        <div className="section-header">
          <span className="subtitle">Brand FAQs</span>
          <h2>{brandData.name} FAQs in <span className="text-gradient">{cityName}</span></h2>
        </div>
        <div className="local-faq-list">
          {formattedFaqs.map((faq, idx) => (
            <div key={idx} className="local-faq-card glass">
              <h4>{faq.q}</h4>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Linking Hub */}
      <section className="local-linking-hub section-padding">
        <div className="section-header">
          <span className="subtitle">Explore Brands</span>
          <h2>Other <span className="text-gradient">Authorized Brands</span></h2>
        </div>
        <div className="linking-grid">
          {Object.keys(brandMap).map((bKey) => {
            if (bKey === activeBrandKey) return null;
            const bData = brandMap[bKey];
            let bPrefix = (bKey === "luminous" || bKey === "microtek" || bKey === "blue-bird") ? `${bKey}-dealer` : `${bKey}-battery-dealer`;
            return (
              <div key={bKey} className="linking-city-col">
                <h4>{bData.name} Dealer</h4>
                <div className="city-links">
                  <Link to={`/${bPrefix}-in-${activeCityKey}`} className="city-link">
                    {bData.name} Dealer in {cityName}
                  </Link>
                  <Link to={`/${bPrefix}-in-gwalior`} className="city-link">
                    {bData.name} Dealer in Gwalior
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default BrandLandingPage;
