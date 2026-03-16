import React from 'react';

const Industries = () => {
  const industries = [
    'Dairy Industry',
    'Water Treatment Plants',
    'Milk Processing Units',
    'Food & Beverage Industry'
  ];

  return (
    <section id="industries" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#0A2540] mb-12">Industries We Serve</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {industries.map((industry, index) => (
            <div key={index} className="bg-[#F8FAFC] rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold text-[#0A2540] mb-4">{industry}</h3>
              <p className="text-[#111827]">Reliable solutions for {industry.toLowerCase()} needs.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;