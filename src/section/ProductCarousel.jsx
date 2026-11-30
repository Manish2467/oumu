import React, { useState, useEffect } from "react";

const ProductCarousel = ({ images }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] rounded-xl overflow-hidden shadow-xl bg-black flex items-center justify-center">
      {/* Image Container */}
      <div className="relative w-full h-full flex items-center justify-center">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={img}
              alt={`Product ${index + 1}`}
              className="w-auto h-full max-h-full max-w-full object-contain"
            />
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-4 left-0 right-0 px-4">
        <div className="flex space-x-1">
          {images.map((_, index) => (
            <div key={index} className="h-1 bg-gray-300 flex-1 rounded-full">
              <div
                className={`h-full bg-blue-500 rounded-full transition-all duration-[5000ms] ${
                  index === activeIndex ? "w-full" : "w-0"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-3 rounded-full hover:bg-white shadow-lg transition-all"
      >
        ❮
      </button>
      <button
        onClick={() => setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-3 rounded-full hover:bg-white shadow-lg transition-all"
      >
        ❯
      </button>
    </div>
  );
};

export default ProductCarousel;
