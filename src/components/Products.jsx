import React, { useState } from 'react';

const Products = ({ productsData }) => {
  const defaultProductDetails = {
    'Bulk Milk Coolers': {
      description: 'Our Bulk Milk Coolers are designed for efficient and reliable milk cooling solutions for dairy farms and processing plants. These systems ensure optimal temperature control to preserve milk quality and extend shelf life.',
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
    'Reverse Osmosis Plants': {
      description: 'Our Reverse Osmosis Plants provide high-capacity industrial water purification systems that remove impurities and contaminants, delivering clean water for various industrial applications.',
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
    'Pouch Packing Machines': {
      description: 'Our Pouch Packing Machines are high-speed automatic liquid packaging machines designed for efficient and hygienic packaging of liquids in pouches.',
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
  };

  const defaultProducts = [
    {
      title: 'Bulk Milk Coolers',
      description: 'Efficient and reliable milk cooling solutions for dairy farms and processing plants.',
      image: 'placeholder1.jpg'
    },
    {
      title: 'Reverse Osmosis Plants',
      description: 'High-capacity industrial water purification systems.',
      image: 'placeholder2.jpg'
    },
    {
      title: 'Pouch Packing Machines',
      description: 'High-speed automatic liquid packaging machines.',
      image: 'placeholder3.jpg'
    }
  ];

  const products = productsData && productsData.length > 0 ? productsData : defaultProducts;
  const productDetails = productsData && productsData.length > 0 
    ? products.reduce((acc, product) => {
        acc[product.title] = {
          description: product.detailedDescription || product.description,
          features: product.features || [],
          images: product.images || [],
          video: product.video || ''
        };
        return acc;
      }, {})
    : defaultProductDetails;

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'list'

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-[#0A2540]">Our Products</h2>
          <button
            onClick={() => setViewMode(viewMode === 'cards' ? 'list' : 'cards')}
            className="bg-[#1E88E5] text-white px-6 py-2 rounded hover:bg-[#1565C0] transition-colors"
          >
            {viewMode === 'cards' ? 'View All Products' : 'View as Cards'}
          </button>
        </div>

        {viewMode === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="bg-[#F8FAFC] rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="h-64 bg-gray-300 flex items-center justify-center text-gray-500">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span>{product.title} Image</span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-[#0A2540] mb-4">{product.title}</h3>
                  <p className="text-[#111827] mb-6">{product.description}</p>
                  <button 
                    onClick={() => { setSelectedProduct(product.title); setShowModal(true); }}
                    className="bg-[#1E88E5] text-white px-6 py-2 rounded hover:bg-[#1565C0] transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {products.map((product, index) => (
              <div key={index} className="bg-[#F8FAFC] rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3">
                    <div className="h-48 bg-gray-300 flex items-center justify-center text-gray-500 rounded-lg overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span>{product.title} Image</span>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-[#0A2540] mb-4">{product.title}</h3>
                    <p className="text-[#111827] mb-4">{product.description}</p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => { setSelectedProduct(product.title); setShowModal(true); }}
                        className="bg-[#1E88E5] text-white px-6 py-2 rounded hover:bg-[#1565C0] transition-colors"
                      >
                        View Details
                      </button>
                      <button className="border-2 border-[#1E88E5] text-[#1E88E5] px-6 py-2 rounded hover:bg-[#1E88E5] hover:text-white transition-colors">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-3xl font-bold text-[#0A2540]">{selectedProduct}</h3>
                <button 
                  onClick={() => setShowModal(false)} 
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  &times;
                </button>
              </div>
              <p className="text-[#111827] mb-6">{productDetails[selectedProduct].description}</p>
              <div className="mb-6">
                <h4 className="text-xl font-semibold text-[#0A2540] mb-4">Key Features</h4>
                <ul className="list-disc list-inside text-[#111827] space-y-2">
                  {productDetails[selectedProduct].features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-6">
                <h4 className="text-xl font-semibold text-[#0A2540] mb-4">Product Images</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {productDetails[selectedProduct].images.map((img, idx) => (
                    <div key={idx} className="h-48 bg-gray-300 flex items-center justify-center text-gray-500 rounded-lg overflow-hidden">
                      {img ? (
                        <img
                          src={img}
                          alt={`${selectedProduct} ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span>Image {idx + 1}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xl font-semibold text-[#0A2540] mb-4">Product Video</h4>
                {productDetails[selectedProduct].video ? (
                  <video
                    controls
                    className="h-64 w-full rounded-lg bg-black"
                    src={productDetails[selectedProduct].video}
                  >
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="h-64 bg-gray-300 flex items-center justify-center text-gray-500 rounded-lg">
                    No video available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;