import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#0A2540] mb-12">Contact Us</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-[#0A2540] mb-2">Phone Number</h3>
                <p className="text-[#111827]">+91 XXXXX XXXXX</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#0A2540] mb-2">Email Address</h3>
                <p className="text-[#111827]">info@aadiwunitech.com</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#0A2540] mb-2">Factory Location</h3>
                <p className="text-[#111827]">123 Industrial Area, City, State, India</p>
              </div>
            </div>
          </div>
          <div>
            <div className="w-full h-96 bg-gray-300 rounded-lg flex items-center justify-center text-gray-500">
              Embedded Google Map (Placeholder)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;