import React, { useState, useEffect } from "react";

const ContactUs = () => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 1024) {
        setIsScrolled(window.scrollY > 30);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-32 right-4 lg:right-6 z-50 bg-white shadow-lg rounded-lg p-4 transition-all duration-500 ease-out ${
        // Mobile always visible with bounce animation
        "opacity-100 translate-x-0" 
      } ${
        // Desktop behavior
        window.innerWidth >= 1024 
          ? isScrolled 
            ? "lg:opacity-100 lg:translate-x-0 lg:visible" 
            : "lg:opacity-0 lg:translate-x-8 lg:invisible"
          : ""
      } ${
        isMinimized ? "w-12 h-12 flex items-center justify-center" : "w-64"
      }`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsMinimized(!isMinimized)}
        className={`absolute top-2 ${
          isMinimized ? "right-2" : "-right-4"
        } w-8 h-8 bg-blue-600 text-white rounded-full shadow-md flex items-center justify-center 
        transition-all duration-300 hover:scale-110`}
      >
        {isMinimized ? "☏" : "☏"}
      </button>

      {/* Contact Us Content */}
      {!isMinimized && (
        <div className="flex items-center space-x-4">
          <i className="fas fa-phone-alt h-12 w-12 bg-blue-900 rounded-full text-white text-center p-[15px] 
          animate-pulse"></i>
          <div>
            <p className="text-sm text-center lg:text-left font-semibold">
              Contact Us Today
            </p>
            <p className="text-md font-normal">(+86) 1500-1982-723</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactUs;