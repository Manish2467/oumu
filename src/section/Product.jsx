import React, { useState, useEffect } from "react";
import Card from "../components/Card";
import { products } from "../constants";
import { product } from "../assets/";
import CategorySection from "./Category";

// Add this new component
const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 2000) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={`fixed z-10 bottom-8 right-8 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        onClick={scrollToTop}
        className="bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600
         hover:to-purple-700 text-white p-4 rounded-full shadow-xl 
         hover:shadow-2xl transition-all duration-300 transform hover:scale-110 group"
      >
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 15l7-7 7 7"
          />
        </svg>
        <span className="absolute -right-2 -top-2 bg-white text-blue-600 px-2 py-1 rounded-full text-xs font-bold shadow-md transform -translate-y-full opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Go to Top
        </span>
      </button>
    </div>
  );
};

const Product = () => {
  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <ScrollToTop />

      <section className="relative pb-16 bg-blue-100">
        {/* Background Image */}
        <div
          className="relative w-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${product})`,
            height: "450px",
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black opacity-50"></div>

          {/* Description Content */}
          <div className="relative z-10 pt-20 text-center max-w-4xl mx-auto text-white">
            <p className="text-blue-400 font-semibold text-lg mb-2">
              Trusted International Trading
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
              Quality Products, Global Reach
            </h2>
            <div className="h-1 w-auto bg-blue-500 mb-5" />
            <p className="text-lg sm:text-xl text-gray-200">
              Oumu International Trading Co., Ltd is an international trading
              company with offices in Yiwu. Founded in 2024, we aim to find
              high-quality factories across China to provide our customers with
              cost-effective products and services.
            </p>
          </div>
        </div>

        {/* Product Cards */}
        <div className="relative -mt-10 md:-mt-16 lg:-mt-20 px-6 sm:px-16 lg:px-32">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-screen-lg mx-auto">
            {products.map((product) => (
              <div
                key={product.id}
                onClick={() =>
                  handleScroll(product.title.toLowerCase().replace(/ /g, "-"))
                }
                className="cursor-pointer"
              >
                <Card
                  icon={product.icon}
                  title={product.title}
                  description={product.description}
                  specificBg={product.specificBg}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Section */}
      <div className="bg-white">
        <CategorySection />
      </div>
    </div>
  );
};

export default Product;
