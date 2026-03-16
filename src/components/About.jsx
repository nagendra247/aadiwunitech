import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-6">Aadiw Unitech</h2>
            <p className="text-[#111827] text-lg mb-6">
             Welcome to Aadiw Unitech. We are committed to delivering reliable and high-quality manufacturing solutions for the dairy and water treatment industries. Our goal is to build durable, efficient machines that meet strict industrial standards and provide long-term value to our clients.
            </p>
            <p className="text-[#111827]">
             With years of experience and dedication to innovation, we strive to ensure quality, performance, and customer satisfaction in everything we do. <br />
             Warm regards, <br />
             Mr. Pradeep K. <br />
             Founder, Aadiw Unitech
            </p>
          </div>
          <div className="flex justify-center">
            <div className="">
              <img src="src/assets/owner.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;