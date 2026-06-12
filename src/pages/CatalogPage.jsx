import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Catalog from '../sections/Catalog';

const CatalogPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <Helmet>
        <title>All Products - Batteries & Inverters | Shree Sainath Batteries</title>
        <meta name="description" content="Explore our complete catalog of batteries and inverters from top brands like Luminous, Exide, and Amaron." />
      </Helmet>
      
      <div style={{ paddingTop: '80px' }}>
        {/* We add paddingTop so it doesn't hide behind the transparent/fixed Navbar */}
        <Catalog showSearch={true} />
      </div>
    </>
  );
};

export default CatalogPage;
