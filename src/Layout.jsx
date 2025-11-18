// src/components/Layout.js
import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  // Scroll to top when component mounts or when route changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Use 'instant' instead of 'smooth' for immediate scroll
    });
  }, [children]); // Dependency on children ensures this runs when route changes

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar at top */}
      <Navbar />

      {/* Dynamic content with proper spacing for fixed navbar */}
      <main className="flex-grow bg-gray-100 pt-16 md:pt-20 relative">
        {children}
      </main>

      {/* Footer at bottom */}
      <Footer />
    </div>
  );
};

export default Layout;