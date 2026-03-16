import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import WhyChoose from './components/WhyChoose';
import Industries from './components/Industries';
import Testimonials from './components/Testimonials';
import About from './components/About';
import EnquiryForm from './components/EnquiryForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Admin from './components/Admin';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [productsData, setProductsData] = useState(() => {
    // Load products from localStorage on initial render
    const savedProducts = localStorage.getItem('aadiwunitech_products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const [testimonialsData, setTestimonialsData] = useState(() => {
    // Load testimonials from localStorage on initial render
    const savedTestimonials = localStorage.getItem('aadiwunitech_testimonials');
    return savedTestimonials
      ? JSON.parse(savedTestimonials)
      : [
          {
            name: 'Rajesh Kumar',
            position: 'Dairy Farm Owner',
            quote: "Aadiw Unitech's Bulk Milk Coolers have revolutionized our dairy operations. The reliability and efficiency are unmatched."
          },
          {
            name: 'Priya Sharma',
            position: 'Water Treatment Plant Manager',
            quote: "Their Reverse Osmosis Plants deliver exceptional water quality. We've seen significant improvements in our purification process."
          },
          {
            name: 'Amit Patel',
            position: 'Food Processing Director',
            quote: 'The Pouch Packing Machines are a game-changer for our packaging line. High-speed and precise - exactly what we needed.'
          }
        ];
  });

  const handleSaveProducts = (products) => {
    setProductsData(products);
    // Save to localStorage
    localStorage.setItem('aadiwunitech_products', JSON.stringify(products));
    console.log('Products saved:', products);
  };

  const handleSaveTestimonials = (testimonials) => {
    setTestimonialsData(testimonials);
    // Save to localStorage
    localStorage.setItem('aadiwunitech_testimonials', JSON.stringify(testimonials));
    console.log('Testimonials saved:', testimonials);
  };

  if (isAdmin) {
    return (
      <Admin
        onSaveProducts={handleSaveProducts}
        currentProducts={productsData}
        onSaveTestimonials={handleSaveTestimonials}
        currentTestimonials={testimonialsData}
        onBackToHome={() => setIsAdmin(false)}
      />
    );
  }

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Products productsData={productsData} />
      <WhyChoose />
      <Industries />
      <Testimonials testimonialsData={testimonialsData} />
      <About />
      <EnquiryForm />
      <Contact />
      <Footer onAdminClick={() => setIsAdmin(true)} />
    </div>
  );
}

export default App;