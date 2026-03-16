import React from 'react';

const Footer = ({ onAdminClick }) => {
  return (
    <footer className="bg-[#0A2540] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Aadiw Unitech</h3>
            <p className="text-gray-300">Reliable manufacturing solutions for dairy and water treatment industries.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="#products" className="text-gray-300 hover:text-white transition-colors">Products</a></li>
              <li><a href="#industries" className="text-gray-300 hover:text-white transition-colors">Industries</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-white transition-colors">About</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Bulk Milk Coolers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Reverse Osmosis Plants</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Pouch Packing Machines</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">+91 XXXXX XXXXX</li>
              <li className="text-gray-300">info@aadiwunitech.com</li>
              <li className="text-gray-300">123 Industrial Area, City, State</li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Facebook</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">&copy; 2024 Aadiw Unitech. All rights reserved.</p>
          <button
            onClick={onAdminClick}
            className="text-gray-500 text-xs mt-2 hover:text-gray-300 transition-colors"
            style={{ fontSize: '10px' }}
          >
            Admin Access
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;