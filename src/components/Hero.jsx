import React, { useEffect, useState } from 'react';

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    {
      src: 'src/assets/Packaged-Drinking-Water-Plant.jpg',
      alt: 'Packaged Drinking Water Plant'
    },
    {
      src: 'src/assets/Water-Plant-Machinery.jpg',
      alt: 'Water Plant Machinery'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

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
              We manufacture Bulk Milk Coolers, Reverse Osmosis (RO) Plants, and Water Pouch Packing Machines designed for reliable and long-term industrial use.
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
            <div className="w-full max-w-lg h-96 bg-gray-300 rounded-lg overflow-hidden shadow-lg">
              <img
                src={images[currentImageIndex].src}
                alt={images[currentImageIndex].alt}
                className="h-full w-full object-cover transition-opacity duration-700 ease-in-out"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;