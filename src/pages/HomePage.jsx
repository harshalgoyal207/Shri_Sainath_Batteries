import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../sections/Hero';
import BrandMarquee from '../sections/BrandMarquee';
import ProductShowcase from '../sections/ProductShowcase';
import SolarSolutions from '../sections/SolarSolutions';
import TrustExperience from '../sections/TrustExperience';
import Services from '../sections/Services';
import WhyChooseUs from '../sections/WhyChooseUs';
import Gallery from '../sections/Gallery';
import CustomerReviews from '../sections/CustomerReviews';
import Faqs from '../sections/Faqs';
import SeoLocations from '../sections/SeoLocations';
import Contact from '../sections/Contact';
import VirtualTour from '../sections/VirtualTour';
import Catalog from '../sections/Catalog';

const HomePage = () => {
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Shree Sainath Batteries",
    "image": "https://shreesainathbatteries.com/favicon.jpeg",
    "description": "The best battery shop and inverter dealer in Morena. Authorized distributor for Exide, Amaron, Luminous, Microtek, and Blue Bird.",
    "telephone": "+919039813822",
    "url": "https://shreesainathbatteries.com/",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "KK Gupta Ke Bagal Se, Mill Area Road, Morena",
      "addressLocality": "Morena",
      "addressRegion": "Madhya Pradesh",
      "postalCode": "476001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 26.495,
      "longitude": 77.992
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "21:00"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "254"
    }
  };

  return (
    <>
      <Helmet>
        <title>Best Battery, Inverter & Solar Panel Shop in Morena | Shree Sainath Batteries</title>
        <meta name="description" content="Looking for the best battery shop, inverter dealer, or solar panel distributor in Morena? Shree Sainath Batteries is a leading battery wholesaler & distributor for Luminous, Exide, Amaron, and Microtek. Serving Morena, Gwalior, Ambah, Banmore, Joura, and Sabalgarh." />
        <link rel="canonical" href="https://shreesainathbatteries.com/" />
        <meta property="og:title" content="Best Battery, Inverter & Solar Panel Shop in Morena | Shree Sainath Batteries" />
        <meta property="og:description" content="Authorized distributor for Exide, Amaron, Luminous, and Solar panels in Morena." />
        <meta property="og:url" content="https://shreesainathbatteries.com/" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      
      <Hero />
      <BrandMarquee />
      <ProductShowcase />
      <Catalog limit={8} showExploreButton={true} />
      <SolarSolutions />
      <TrustExperience />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <VirtualTour />
      <CustomerReviews />
      <Faqs />
      <SeoLocations />
      <Contact />
    </>
  );
};

export default HomePage;
