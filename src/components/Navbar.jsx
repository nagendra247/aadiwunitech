import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-[#0A2540]">Aadiw Unitech</h1>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-[#111827] hover:text-[#1E88E5] transition-colors">Home</a>
            <a href="#products" className="text-[#111827] hover:text-[#1E88E5] transition-colors">Products</a>
            <a href="#industries" className="text-[#111827] hover:text-[#1E88E5] transition-colors">Industries</a>
            <a href="#about" className="text-[#111827] hover:text-[#1E88E5] transition-colors">About</a>
            <a href="#contact" className="text-[#111827] hover:text-[#1E88E5] transition-colors">Contact</a>
            <button className="bg-[#FF7A00] text-white px-4 py-2 rounded hover:bg-[#e66a00] transition-colors">Get Quote</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;