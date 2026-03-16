import React, { useState, useEffect } from 'react';

const Testimonials = ({ testimonialsData }) => {
  const defaultTestimonials = [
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

  const testimonials = testimonialsData && testimonialsData.length > 0 ? testimonialsData : defaultTestimonials;

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#0A2540] mb-12">What Our Customers Say</h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 text-center">
            <h4 className="font-semibold text-[#0A2540] mb-2">{testimonials[currentIndex].name}</h4>
            <p className="text-[#1E88E5] text-sm mb-4">{testimonials[currentIndex].position}</p>
            <p className="text-[#111827] italic text-lg">"{testimonials[currentIndex].quote}"</p>
          </div>
          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-[#1E88E5]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;