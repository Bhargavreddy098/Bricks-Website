import React from 'react';
import { Star, Building, ShoppingCart } from 'lucide-react';

const Products = () => {
  const products = [
    {
      id: 1,
      name: 'Hyderabad Red Bricks',
      description:
        'High-quality red bricks sourced from Karimnagar, perfect for construction projects. Available in various types and standard sizes for durability and strength.',
      price: '₹9.50',
      priceLabel: 'Price per Brick',
      buttonText: 'Buy',
      images: ['/bricks3.jpeg'],
    },
    {
      id: 2,
      name: 'Durable PVC Bricks',
      description:
        'Our PVC bricks are made from premium materials, ensuring longevity and resistance. Ideal for various construction applications and available in standard sizes.',
      price: '₹9.50',
      priceLabel: 'Price per Brick',
      buttonText: 'Buy',
      images: ['/bricks8.jpeg'],
    },
    {
      id: 3,
      name: 'Quality RRR Bricks',
      description:
        'RRR bricks provide exceptional strength and durability, made from high-quality red clay. Perfect for all your construction needs with standard sizing options.',
      price: '₹9.50',
      priceLabel: 'Price per Brick',
      buttonText: 'Buy',
      images: ['/bricks7.jpeg'],
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      content:
        'SSN Construction Materials provided excellent quality bricks for my project. Highly recommended for durability and strength.',
      
      location: 'Hyderabad',
    },
    {
      id: 2,
      name: 'Anita Rao',
      content:
        'The red bricks from SSN are top-notch! Perfect for my construction needs and very affordable too.',
      
      location: 'Karimnagar',
    },
  ];

  const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '15+', label: 'Years Experience' },
    { value: '10M+', label: 'Bricks Supplied' },
  ];

  const businessNumber = '+919063742396';

  const handleWhatsAppRedirect = (product) => {
    const message = `Hi, I'm interested in purchasing the ${product.name} priced at ${product.price}. Please provide more details.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${businessNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center text-white py-20 md:py-32"
        style={{ backgroundImage: "url('/bricks6.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative container mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Premium Bricks Collection</h1>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            High-quality red bricks for durable construction projects in Hyderabad
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-amber-300">{stat.value}</div>
                <div className="text-amber-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Premium Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our range of high-quality bricks for all construction needs.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white text-xs font-bold px-2 py-1 rounded">
                    {product.priceLabel}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <span className="text-2xl font-bold text-amber-600 mt-2 sm:mt-0">{product.price}</span>
                  </div>

                  <p className="text-gray-600 mb-6 text-sm">{product.description}</p>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
                    <div className="flex items-center text-gray-500 text-sm">
                      <Building className="h-4 w-4 mr-1" />
                      <span>In Stock</span>
                    </div>

                    <button
                      onClick={() => handleWhatsAppRedirect(product)}
                      className="px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium rounded-lg transition duration-300 flex items-center"
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      {product.buttonText}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        className="relative py-16 md:py-24 bg-cover bg-center"
        style={{ backgroundImage: "url('/bricks1.jpeg')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Customer Testimonials</h2>
            <p className="text-amber-100 max-w-2xl mx-auto">
              What our customers say about our premium quality bricks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white/20 backdrop-blur-md rounded-xl p-6 sm:p-8 border border-white/30"
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-start mb-4 sm:mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-0 sm:mr-4 mb-4 sm:mb-0">
                   
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-xl font-bold text-white">{testimonial.name}</h3>
                    <p className="text-amber-200">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex justify-center sm:justify-start text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>

                <p className="text-white italic mb-4 sm:mb-6">"{testimonial.content}"</p>

                <div className="flex items-center text-amber-200 text-sm">
                  <Building className="h-4 w-4 mr-2" />
                  Verified Customer
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
