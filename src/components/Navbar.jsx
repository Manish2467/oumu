import React, { useState } from "react";
// import { FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import { logo } from "../assets/";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="bg-white shadow-md relative">
      <div className="container mx-auto max-w-screen-xl px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0" onClick={closeMenu}>
            <img
              src={logo}
              alt="Oumu Logo"
              className="h-8 sm:h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center absolute left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-gray-900 text-sm font-medium" onClick={closeMenu}>
                HOME
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-gray-900 text-sm font-medium" onClick={closeMenu}>
                ABOUT US
              </Link>
              <Link to="/services" className="text-gray-700 hover:text-gray-900 text-sm font-medium" onClick={closeMenu}>
                SERVICES
              </Link>
              <Link to="/products" className="text-gray-700 hover:text-gray-900 text-sm font-medium" onClick={closeMenu}>
                PRODUCTS
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-gray-900 text-sm font-medium" onClick={closeMenu}>
                CONTACT
              </Link>
            </div>
          </div>

          {/* Desktop Contact Section */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="bg-blue-900 rounded-full p-2">
              <i className="fas fa-phone-alt text-white text-sm w-4 h-4 flex items-center justify-center" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-600">Contact Us Today</p>
              <p className="text-sm font-medium text-gray-900">
                (+86) 1500-1982-723
              </p>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-blue-900 hover:text-blue-800"
            aria-label="Toggle navigation"
          >
            <i className={`fas fa-${isMenuOpen ? "times" : "bars"} text-xl`} />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 z-50 transition-all duration-300 ${
            isMenuOpen 
              ? "opacity-100 visible translate-y-0" 
              : "opacity-0 invisible -translate-y-2"
          }`}
        >
          <div className="container mx-auto px-4 sm:px-6 py-4">
            <div className="flex flex-col items-center space-y-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-gray-900 w-full text-center py-2"
                onClick={closeMenu}
              >
                HOME
              </Link>
              <Link
                to="/about"
                className="text-gray-700 hover:text-gray-900 w-full text-center py-2"
                onClick={closeMenu}
              >
                ABOUT US
              </Link>
              <Link
                to="/services"
                className="text-gray-700 hover:text-gray-900 w-full text-center py-2"
                onClick={closeMenu}
              >
                SERVICES
              </Link>
              <Link
                to="/products"
                className="text-gray-700 hover:text-gray-900 w-full text-center py-2"
                onClick={closeMenu}
              >
                PRODUCTS
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-gray-900 w-full text-center py-2"
                onClick={closeMenu}
              >
                CONTACT
              </Link>

              {/* Mobile Contact Section */}
              <div className="mt-4 pt-4 border-t border-gray-100 w-full text-center">
                <div className="flex items-center justify-center gap-3">
                  <div className="bg-blue-900 rounded-full p-2">
                    <i className="fas fa-phone-alt text-white text-sm" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600">Contact Us Today</p>
                    <p className="text-sm font-medium text-gray-900">
                      (+86) 1500-1982-723
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;