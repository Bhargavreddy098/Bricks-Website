import React from 'react';
import { Heart, ArrowUp, Twitter, Linkedin, Instagram, Dribbble } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', section: 'home' },
    { name: 'Products', section: 'products' },
    { name: 'About', section: 'about' },
    { name: 'Contact', section: 'contact' },
  ];

  const socialLinks = [
    { name: 'Twitter', url: '#', icon: <Twitter className="w-5 h-5" /> },
    { name: 'LinkedIn', url: '#', icon: <Linkedin className="w-5 h-5" /> },
    { name: 'Instagram', url: '#', icon: <Instagram className="w-5 h-5" /> },
    { name: 'Dribbble', url: '#', icon: <Dribbble className="w-5 h-5" /> },
  ];

  const brickColor = '#B7410E'; // Brick color

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand & Newsletter */}
            <div className="sm:col-span-2">
              <button
                onClick={() => scrollToSection('home')}
                className="text-3xl font-bold bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200 mb-4"
              >
                Bricks
              </button>
              <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                Creating beautiful digital experiences that connect brands with their audiences.
                Transform your vision into reality with our innovative design solutions.
              </p>

              {/* Newsletter Signup */}
              <div className="max-w-md">
                <h4 className="font-semibold mb-3">Stay Updated</h4>
                <div className="flex flex-col sm:flex-row">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 mb-2 sm:mb-0 sm:mr-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                  />
                  <button className="px-6 py-2 bg-gradient-to-r from-amber-700 to-amber-900 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.section)}
                      className="text-gray-300 hover:text-amber-500 transition-colors duration-200"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Legal */}
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-3 mb-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:bg-gray-700 transform hover:scale-110 transition-all duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="sr-only">{social.name}</span>
                    {social.icon}
                  </a>
                ))}
              </div>

              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-gray-300 hover:text-amber-500 transition-colors duration-200"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="block text-gray-300 hover:text-amber-500 transition-colors duration-200"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 sm:mb-0 text-center sm:text-left">
              © 2024 Bricks. Made with{' '}
              <Heart className="inline w-4 h-4" style={{ color: brickColor }} /> for amazing experiences.
            </p>

            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-gray-400 hover:text-amber-500 transition-colors duration-200 group mt-2 sm:mt-0"
            >
              <span className="text-sm">Back to top</span>
              <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-amber-900 transform group-hover:-translate-y-1 transition-all duration-300">
                <ArrowUp className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
