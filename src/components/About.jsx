import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-6">About Aadiw Unitech</h2>
            <p className="text-[#111827] text-lg mb-6">
              Aadiw Unitech is committed to delivering reliable manufacturing solutions for dairy and water treatment industries. Our machines meet strict industrial standards and ensure durability, efficiency, and long-term performance.
            </p>
            <p className="text-[#111827]">
              With years of experience in the field, we specialize in creating equipment that stands the test of time and provides exceptional value to our clients.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-lg h-96 bg-gray-300 rounded-lg flex items-center justify-center text-gray-500">
              Factory or engineering team image (Placeholder)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;