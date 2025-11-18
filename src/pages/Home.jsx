// src/pages/Home.js
import React from "react";
import { Link } from "react-router-dom";
import {
  Star,
  Phone,
  Award,
  Building,
  Truck,
  Shield,
  CheckCircle,
  ChevronRight,
  User,
} from "lucide-react";

const Home = () => {
  const services = [
    {
      title: "Quality Brick Supply",
      description:
        "SSN Constructions offers durable Karimnagar red bricks for all your construction needs in Hyderabad.",
      icon: <Building className="h-7 w-7 text-amber-600" />,
    },
    {
      title: "PSB Bricks",
      description:
        "Explore our range of PVC, RRR, SVB, RBS, MSB, TBI, and PSB bricks.",
      icon: <Shield className="h-7 w-7 text-amber-600" />,
    },
    {
      title: "RRR Bricks",
      description:
        "Our bricks are made from premium red clay sourced from Karimnagar for lasting strength.",
      icon: <Award className="h-7 w-7 text-amber-600" />,
    },
    {
      title: "PVC Bricks",
      description:
        "Standard size bricks available at competitive pricing for your construction projects.",
      icon: <Truck className="h-7 w-7 text-amber-600" />,
    },
  ];

  const galleryImages = [
    { id: 1, src: "/bricks2.jpeg", alt: "Wall of red bricks" },
    { id: 2, src: "/bricks3.jpeg", alt: "Hollow bricks stack" },
    { id: 3, src: "/bricks4.jpeg", alt: "Construction site" },
    { id: 4, src: "/bricks5.jpeg", alt: "Brick texture close-up" },
    { id: 5, src: "/bricks6.jpeg", alt: "Workers at kiln" },
    { id: 6, src: "/bricks1.jpeg", alt: "Red clay bricks" },
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      location: "Hyderabad",
      content:
        "SSN Constructions provided excellent quality bricks for my project. Highly recommended!",
      rating: 5,
    },
    {
      name: "Anita Rao",
      location: "Karimnagar",
      content:
        "The durability and strength of the Karimnagar red bricks exceeded my expectations. Great service and timely delivery!",
      rating: 5,
    },
  ];

  const stats = [
    { value: "150+", label: "Trusted by Builders" },
    { value: "15+", label: "Years of Experience" },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "url('/WhatsApp Image 2025-09-27 at 5.19.41 PM.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-screen-xl mx-auto px-4 py-16 sm:py-20 md:py-28 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Hyderabad's <span className="text-amber-300">Red Bricks</span> for
            Construction
          </h1>
          <p className="text-base sm:text-lg text-amber-100 mb-6">
            Prominent supplier of Karimnagar red bricks in Hyderabad, ensuring
            durability and strength.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
                <p className="text-white/80 text-xs sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to="/contact"
              className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white text-amber-800 font-medium rounded-full shadow hover:bg-gray-100"
            >
              <Phone className="inline mr-1.5 h-4 w-4 sm:h-5 sm:w-5" />
              Contact Us
            </Link>
            <Link
              to="/products"
              className="px-5 py-2.5 sm:px-6 sm:py-3 bg-transparent text-white border border-white/50 rounded-full hover:bg-white/10"
            >
              View Products
              <ChevronRight className="ml-1.5 h-4 w-4 inline" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 md:py-20 bg-amber-50">
        <div className="max-w-screen-xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-1/2 relative">
            <img
              src="/bricks1.jpeg"
              alt="Red bricks"
              className="w-full rounded-xl shadow-lg"
            />
            <div className="absolute -bottom-4 -right-4 bg-amber-600 text-white p-3 rounded-lg">
              <p className="text-xl font-bold">15+</p>
              <p className="text-xs">Years Experience</p>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              Quality Bricks for Every Construction Need
            </h2>
            <p className="text-gray-600 mb-6">
              SSN Constructions is your trusted supplier of high-quality
              Karimnagar red bricks in Hyderabad.
            </p>
            <ul className="space-y-2 mb-6">
              {[
                "Premium quality red clay bricks",
                "Competitive pricing for all budgets",
                "Timely delivery across Hyderabad",
                "Expert consultation for your project",
              ].map((item, i) => (
                <li key={i} className="flex items-start text-gray-700">
                  <CheckCircle className="h-4 w-4 text-amber-600 mt-0.5 mr-2" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
            >
              Contact Us <ChevronRight className="ml-1.5 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Our Brick Products
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our range of high-quality bricks for all construction
              needs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div
                key={i}
                className="bg-amber-50 p-6 rounded-xl border hover:shadow-md"
              >
                <div className="mb-4 p-2.5 bg-amber-100 w-12 h-12 rounded-lg flex items-center justify-center">
                  {s.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-sm">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Our Gallery
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our high-quality Karimnagar red bricks.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <div
                key={img.id}
                className="rounded-xl overflow-hidden shadow-md"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-52 object-cover sm:h-60"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Customer Reviews
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See what our customers say about our red bricks.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-amber-50 p-6 rounded-xl">
                <div className="flex text-amber-400 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4">"{t.content}"</p>
                <div className="flex items-center">
                  <div className="bg-amber-200 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                    <User className="h-5 w-5 text-amber-700" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{t.name}</p>
                    <p className="text-gray-600 text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
