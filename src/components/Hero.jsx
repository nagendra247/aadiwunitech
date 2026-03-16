import React from 'react';

const Hero = () => {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center bg-[#F8FAFC] pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0A2540] mb-6">
              Engineering Reliable Dairy & Water Treatment Equipment
            </h1>
            <p className="text-xl text-[#111827] mb-8">
              Manufacturers of Bulk Milk Coolers, Reverse Osmosis Plants, and Pouch Packing Machines designed for industrial performance and long-term reliability.
            </p>
            <div className="flex space-x-4">
              <button 
                onClick={scrollToProducts}
                className="bg-[#1E88E5] text-white px-8 py-3 rounded-lg hover:bg-[#1565C0] transition-colors"
              >
                Explore Products
              </button>
              <button className="border-2 border-[#1E88E5] text-[#1E88E5] px-8 py-3 rounded-lg hover:bg-[#1E88E5] hover:text-white transition-colors">Get Quote</button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-lg h-96 bg-gray-300 rounded-lg flex items-center justify-center text-gray-500">
              Large high-quality machine image (Placeholder)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;