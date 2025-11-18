import React from 'react';
import { Star, Building, ArrowRight } from 'lucide-react';

const About = () => {
    // Brick types data
    const brickTypes = [
        { id: 1, name: 'Quality Bricks', description: 'SSN Constructions supplies durable Karimnagar red bricks in Hyderabad.', image: '/bricks1.jpeg' },
        { id: 2, name: 'PVC Bricks', description: 'High-quality PVC bricks for versatile construction applications.', image: '/bricks2.jpeg' },
        { id: 3, name: 'RRR Bricks', description: 'Durable RRR bricks made from premium red clay.', image: '/bricks3.jpeg' },
        { id: 4, name: 'SVB Bricks', description: 'Strength and durability define our SVB brick offerings.', image: '/bricks10.jpeg' },
        { id: 5, name: 'MSB Bricks', description: 'MSB bricks ensure robust construction for various projects.', image: '/bricks8.jpeg' }
    ];

    // Testimonials
    const testimonials = [
        {
            id: 1,
            name: 'Raj Kumar',
            content: 'SSN Constructions provides excellent quality bricks that are durable and perfect for all my projects.',
           
        },
        {
            id: 2,
            name: 'Anita Rao',
            content: 'The variety of bricks offered by SSN Constructions is impressive and meets all my construction needs.',
            
        }
    ];

    // Stats
    const stats = [
        { value: '150+', label: 'Trusted by builders' },
        { value: '15', label: 'Quality assured' }
    ];

    return (
        <div className="bg-white">
            {/* === Hero Section === */}
            <section
                className="relative bg-cover bg-center text-white py-16 sm:py-20 md:py-28 lg:py-32"
                style={{ backgroundImage: "url('/bricks6.jpeg')" }}
            >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative container mx-auto px-4 sm:px-6 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
                        About SSN Construction Materials
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-amber-100 max-w-2xl md:max-w-3xl mx-auto">
                        Leading supplier of high-quality Karimnagar red bricks in Hyderabad, offering a variety of durable brick types for all construction needs.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-12 mt-10 sm:mt-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-4xl sm:text-5xl font-bold text-amber-300 mb-1 sm:mb-2">{stat.value}</div>
                                <div className="text-sm sm:text-base md:text-lg text-amber-100">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* === Brick Types Section === */}
            <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-amber-50">
                <div className="container mx-auto px-4 sm:px-6">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                            Our Premium Brick Types
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl sm:max-w-2xl mx-auto">
                            We offer a variety of high-quality bricks to meet all your construction requirements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        {brickTypes.map((brick) => (
                            <div key={brick.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                                <div className="h-40 sm:h-48 md:h-56 overflow-hidden">
                                    <img
                                        src={brick.image}
                                        alt={brick.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4 sm:p-6">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{brick.name}</h3>
                                    <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">{brick.description}</p>
                                    <button className="text-amber-600 font-medium flex items-center hover:text-amber-700 transition-colors text-sm sm:text-base">
                                        Learn more
                                        <ArrowRight className="ml-1 sm:ml-2 h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* === Testimonials Section === */}
            <section
                className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-cover bg-center"
                style={{ backgroundImage: "url('/bricks2.jpeg')" }}
            >
                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative container mx-auto px-4 sm:px-6">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
                            What Our Customers Say
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-amber-100 max-w-xl sm:max-w-2xl mx-auto">
                            Hear from our satisfied customers about our quality products and services.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-3xl sm:max-w-4xl mx-auto">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="bg-white/20 backdrop-blur-md rounded-xl p-6 sm:p-8 border border-white/30"
                            >
                                <div className="flex items-center mb-4 sm:mb-6">
                                    
                                    <div>
                                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-white">{testimonial.name}</h3>
                                        <div className="flex text-amber-400 mt-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 fill-current" />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <p className="text-sm sm:text-base md:text-lg text-white italic mb-4 sm:mb-6">
                                    "{testimonial.content}"
                                </p>

                                <div className="flex items-center text-amber-200 text-xs sm:text-sm">
                                    <Building className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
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

export default About;
