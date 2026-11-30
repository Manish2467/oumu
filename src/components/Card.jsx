import React from "react";

const Card = ({ icon, title, description, bgColor = "bg-white", specificBg }) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl shadow-xl h-full flex flex-col p-8 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
        specificBg ? "bg-gradient-to-br from-blue-50 to-purple-50" : bgColor
      }`}
    >
      {/* Background Image Overlay */}
      {specificBg && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            backgroundImage: `url(${specificBg})`,
            filter: "brightness(0.4)",
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col flex-grow items-start w-full">
        {/* Icon with Gradient Background */}
        <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl text-white mb-6 shadow-lg">
          {icon}
        </div>

        {/* Title */}
        <h3
          className={`text-2xl font-bold mb-3 transition-colors duration-300 ${
            specificBg
              ? "text-gray-800 group-hover:text-white"
              : "text-gray-800"
          }`}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className={`text-lg text-gray-600 mb-6 transition-colors duration-300 ${
            specificBg
              ? "group-hover:text-gray-200"
              : "text-gray-600"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;