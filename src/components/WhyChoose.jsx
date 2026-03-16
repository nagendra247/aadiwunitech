import React from 'react';

const WhyChoose = () => {
  const features = [
    'Industrial grade manufacturing',
    'Energy efficient systems',
    'Long life performance',
    'Trusted by dairy industries',
    'Custom engineered solutions'
  ];

  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#0A2540] mb-12">Why Choose Aadiw Unitech</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-[#1E88E5] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">✓</span>
              </div>
              <p className="text-[#111827] font-medium">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;