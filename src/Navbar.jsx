import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu as MenuIcon, X as CloseIcon, Building } from "lucide-react";
// import logo from "/Easy task.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "/home" },
    { name: "Products", href: "/Products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href) => {
    return location.pathname === href || (href !== "/home" && location.pathname.startsWith(href));
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-white shadow-sm"
      }`}
      aria-label="Main Navigation"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/home"
            className="flex items-center space-x-3 rounded-lg"
            aria-label="Artha Group - Home"
          >
            {/* <div className="w-10 h-10 bg-gradient-to-r from-amber-600 to-amber-800 rounded-lg flex items-center justify-center">
              <Building className="h-6 w-6 text-white" />
            </div> */}
            <span className="text-xl font-bold bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
             Builmat
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-16">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center font-medium transition-colors duration-200 relative group
                  ${isActive(item.href)
                    ? "text-amber-700 font-semibold"
                    : "text-gray-700 hover:text-amber-600"
                  }`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                <span>{item.name}</span>
                {/* Underline Animation */}
                <span
                  className={`absolute bottom-[-4px] left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 
                    group-hover:w-full ${isActive(item.href) ? "w-full" : ""}`}
                />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 rounded-lg hover:bg-gray-100"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button> 
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0 mt-0 pointer-events-none"
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md border-t border-gray-200 rounded-b-xl shadow-lg">
            <div className="px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block p-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? "bg-amber-50 text-amber-700 font-semibold"
                      : "text-gray-700 hover:bg-amber-50 hover:text-amber-600"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;