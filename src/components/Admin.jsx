import React, { useState } from 'react';

const Admin = ({ onSaveProducts, currentProducts, onSaveTestimonials, currentTestimonials, onBackToHome }) => {
  const [activeTab, setActiveTab] = useState('products');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    if (adminPassword === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
          <h2 className="text-2xl font-bold text-[#0A2540] mb-6 text-center">Admin Login</h2>
          <input
            type="password"
            placeholder="Enter admin password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
          />
          <button
            onClick={handleLogin}
            className="w-full bg-[#1E88E5] text-white py-2 rounded-lg hover:bg-[#1565C0] transition-colors"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="bg-[#0A2540] text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Aadiw Unitech Admin Panel</h1>
          <div className="flex gap-4">
            <button
              onClick={onBackToHome}
              className="bg-[#1E88E5] text-white px-4 py-2 rounded hover:bg-[#1565C0] transition-colors"
            >
              Back to Home
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="bg-[#FF7A00] text-white px-4 py-2 rounded hover:bg-[#e66a00] transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <nav className="flex space-x-4">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'products' ? 'bg-[#1E88E5] text-white' : 'bg-white text-[#0A2540] hover:bg-gray-100'
              }`}
            >
              Manage Products
            </button>
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'testimonials' ? 'bg-[#1E88E5] text-white' : 'bg-white text-[#0A2540] hover:bg-gray-100'
              }`}
            >
              Manage Testimonials
            </button>
          </nav>
        </div>

        {activeTab === 'products' && <ProductManagement onSave={onSaveProducts} currentProducts={currentProducts} />}
        {activeTab === 'testimonials' && (
          <TestimonialManagement
            onSave={onSaveTestimonials}
            currentTestimonials={currentTestimonials}
          />
        )}
      </div>
    </div>
  );
};

const ProductManagement = ({ onSave, currentProducts }) => {
  const [products, setProducts] = useState(currentProducts && currentProducts.length > 0 ? currentProducts : [
    {
      title: 'Bulk Milk Coolers',
      description: 'Efficient and reliable milk cooling solutions for dairy farms and processing plants.',
      image: 'placeholder1.jpg',
      detailedDescription: 'Our Bulk Milk Coolers are designed for efficient and reliable milk cooling solutions for dairy farms and processing plants. These systems ensure optimal temperature control to preserve milk quality and extend shelf life.',
      features: [
        'High-capacity cooling with energy-efficient compressors',
        'Stainless steel construction for durability',
        'Automatic temperature monitoring and control',
        'Easy maintenance and cleaning',
        'Customizable sizes for different farm needs'
      ],
      images: ['bmc1.jpg', 'bmc2.jpg', 'bmc3.jpg', 'bmc4.jpg'],
      video: 'bmc_video.mp4'
    },
    {
      title: 'Reverse Osmosis Plants',
      description: 'High-capacity industrial water purification systems.',
      image: 'placeholder2.jpg',
      detailedDescription: 'Our Reverse Osmosis Plants provide high-capacity industrial water purification systems that remove impurities and contaminants, delivering clean water for various industrial applications.',
      features: [
        'Advanced membrane technology for superior filtration',
        'High flow rates for industrial-scale operations',
        'Automatic backwashing and cleaning cycles',
        'Energy-efficient design with low operating costs',
        'Compact footprint for space-constrained installations'
      ],
      images: ['rop1.jpg', 'rop2.jpg', 'rop3.jpg', 'rop4.jpg'],
      video: 'rop_video.mp4'
    },
    {
      title: 'Pouch Packing Machines',
      description: 'High-speed automatic liquid packaging machines.',
      image: 'placeholder3.jpg',
      detailedDescription: 'Our Pouch Packing Machines are high-speed automatic liquid packaging machines designed for efficient and hygienic packaging of liquids in pouches.',
      features: [
        'High-speed operation up to 1000 pouches per minute',
        'Precise filling and sealing for product integrity',
        'Flexible pouch sizes and formats',
        'Easy changeover between different products',
        'Integrated quality control systems'
      ],
      images: ['ppm1.jpg', 'ppm2.jpg', 'ppm3.jpg', 'ppm4.jpg'],
      video: 'ppm_video.mp4'
    }
  ]);

  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    detailedDescription: '',
    features: [''],
    images: [],
    video: ''
  });

  const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleMainImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    setFormData({ ...formData, image: dataUrl });
  };

  const handleAdditionalImagesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const dataUrls = await Promise.all(files.map((file) => fileToDataUrl(file)));
    setFormData({ ...formData, images: dataUrls });
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    setFormData({ ...formData, video: dataUrl });
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const addFeature = () => {
    setFormData({ ...formData, features: [...formData.features, ''] });
  };

  const removeFeature = (index) => {
    const newFeatures = formData.features.filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures });
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData(products[index]);
  };

  const handleSave = () => {
    if (editingIndex !== null) {
      const updatedProducts = [...products];
      updatedProducts[editingIndex] = formData;
      setProducts(updatedProducts);
      onSave(updatedProducts);
    } else {
      setProducts([...products, formData]);
      onSave([...products, formData]);
    }
    setEditingIndex(null);
    setFormData({
      title: '',
      description: '',
      image: '',
      detailedDescription: '',
      features: [''],
      images: [],
      video: ''
    });
  };

  const handleDelete = (index) => {
    const updatedProducts = products.filter((_, i) => i !== index);
    setProducts(updatedProducts);
    onSave(updatedProducts);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#0A2540] mb-6">Product Management</h2>

      <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <h3 className="text-xl font-semibold mb-4">{editingIndex !== null ? 'Edit Product' : 'Add New Product'}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="title"
            placeholder="Product Title"
            value={formData.title}
            onChange={handleInputChange}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Main Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleMainImageUpload}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#1E88E5] file:text-white hover:file:bg-[#1565C0]"
            />
            {formData.image && (
              <img
                src={formData.image}
                alt="Product preview"
                className="mt-3 h-32 w-full object-cover rounded-lg shadow-sm"
              />
            )}
          </div>
        </div>
        <textarea
          name="description"
          placeholder="Short Description"
          value={formData.description}
          onChange={handleInputChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mt-4 focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
          rows="3"
        />
        <textarea
          name="detailedDescription"
          placeholder="Detailed Description"
          value={formData.detailedDescription}
          onChange={handleInputChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mt-4 focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
          rows="4"
        />

        <div className="mt-4">
          <h4 className="font-semibold mb-2">Product Images (up to 4)</h4>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleAdditionalImagesUpload}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#1E88E5] file:text-white hover:file:bg-[#1565C0]"
          />

          {formData.images && formData.images.length > 0 && (
            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3">
              {formData.images.map((image, idx) => (
                <div key={idx} className="relative">
                  <img
                    src={image}
                    alt={`Product image ${idx + 1}`}
                    className="h-24 w-full object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newImages = formData.images.filter((_, i) => i !== idx);
                      setFormData({ ...formData, images: newImages });
                    }}
                    className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Product Video</label>
          <input
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#1E88E5] file:text-white hover:file:bg-[#1565C0]"
          />
          {formData.video && (
            <video controls className="mt-3 w-full h-64 rounded-lg bg-black">
              <source src={formData.video} />
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        <button
          onClick={handleSave}
          className="mt-4 bg-[#FF7A00] text-white px-6 py-2 rounded hover:bg-[#e66a00] transition-colors"
        >
          {editingIndex !== null ? 'Update Product' : 'Add Product'}
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold mb-4">Current Products</h3>
        <div className="space-y-4">
          {products.map((product, index) => (
            <div key={index} className="border border-gray-200 p-4 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-[#0A2540]">{product.title}</h4>
                  <p className="text-gray-600 mt-1">{product.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="bg-[#1E88E5] text-white px-3 py-1 rounded text-sm hover:bg-[#1565C0]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TestimonialManagement = ({ onSave, currentTestimonials }) => {
  const [testimonials, setTestimonials] = useState(
    currentTestimonials && currentTestimonials.length > 0
      ? currentTestimonials
      : [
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
        ]
  );

  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({ name: '', position: '', quote: '' });

  React.useEffect(() => {
    if (currentTestimonials && currentTestimonials.length > 0) {
      setTestimonials(currentTestimonials);
    }
  }, [currentTestimonials]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setFormData(testimonials[index]);
  };

  const handleSave = () => {
    const updated = [...testimonials];
    if (editingIndex !== null) {
      updated[editingIndex] = formData;
    } else {
      updated.push(formData);
    }

    setTestimonials(updated);
    onSave(updated);

    setEditingIndex(null);
    setFormData({ name: '', position: '', quote: '' });
  };

  const handleDelete = (index) => {
    const updated = testimonials.filter((_, i) => i !== index);
    setTestimonials(updated);
    onSave(updated);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#0A2540] mb-6">Testimonial Management</h2>

      <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <h3 className="text-xl font-semibold mb-4">
          {editingIndex !== null ? 'Edit Testimonial' : 'Add New Testimonial'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Customer Name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
          />
          <input
            type="text"
            name="position"
            placeholder="Position / Title"
            value={formData.position}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
          />
          <textarea
            name="quote"
            placeholder="Testimonial Quote"
            value={formData.quote}
            onChange={handleInputChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E88E5]"
            rows={4}
          />
        </div>
        <button
          onClick={handleSave}
          className="mt-4 bg-[#1E88E5] text-white px-6 py-2 rounded hover:bg-[#1565C0] transition-colors"
        >
          Save Testimonial
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
            <h4 className="text-lg font-semibold text-[#0A2540]">{testimonial.name}</h4>
            <p className="text-[#1E88E5] text-sm mb-4">{testimonial.position}</p>
            <p className="text-[#111827] italic mb-4">"{testimonial.quote}"</p>
            <div className="flex gap-3">
              <button
                onClick={() => handleEdit(index)}
                className="bg-[#1E88E5] text-white px-3 py-1 rounded text-sm hover:bg-[#1565C0]"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;