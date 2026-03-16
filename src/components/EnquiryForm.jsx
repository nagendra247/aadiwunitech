import React, { useState } from 'react';

const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    product: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', mobile: '', email: '', product: '', message: '' });
      } else {
        alert('Failed to send enquiry. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred. Please try again.');
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#0A2540] mb-12">Get a Quote</h2>
        <div className="max-w-md mx-auto bg-[#F8FAFC] rounded-lg p-8 shadow-lg">
          {isSubmitted ? (
            <div className="text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#0A2540] mb-4">Thank You!</h3>
                <p className="text-[#111827] mb-4">
                  Thank you for your enquiry. We will get back to you within 2-3 days.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-[#1E88E5] text-white px-6 py-2 rounded hover:bg-[#1565C0] transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-[#111827] font-medium mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
              />
            </div>
            <div>
              <label htmlFor="mobile" className="block text-[#111827] font-medium mb-2">Mobile Number</label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-[#111827] font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
              />
            </div>
            <div>
              <label htmlFor="product" className="block text-[#111827] font-medium mb-2">Product Interested In</label>
              <select
                id="product"
                name="product"
                value={formData.product}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
              >
                <option value="">Select a product</option>
                <option value="Bulk Milk Coolers">Bulk Milk Coolers</option>
                <option value="Reverse Osmosis Plants">Reverse Osmosis Plants</option>
                <option value="Pouch Packing Machines">Pouch Packing Machines</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-[#111827] font-medium mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#FF7A00] text-white py-3 rounded-lg hover:bg-[#e66a00] transition-colors"
            >
              Send Enquiry
            </button>
          </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default EnquiryForm;