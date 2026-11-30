import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="relative bg-white rounded-lg shadow-lg p-6 transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      {/* Quote Icon */}
      <div className="absolute top-4 right-4 text-4xl text-blue-500">
        <FaQuoteLeft />
      </div>

      {/* Profile Image */}
      <div className="flex justify-center mt-10">
        <img
          src={testimonial.profileImg}
          alt={testimonial.name}
          className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
        />
      </div>

      {/* Rating (5 stars) */}
      <div className="flex justify-center mt-4">
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <FaStar key={index} className="w-5 h-5 text-yellow-500" />
        ))}
      </div>

      {/* Testimonial Message */}
      <p className="text-gray-700 text-lg mt-6">{testimonial.message}</p>

      {/* Name and Position */}
      <div className="text-center mt-4">
        <p className="font-semibold text-lg text-blue-500">
          {testimonial.name}
        </p>
        <p className="text-gray-600">{testimonial.position}</p>
      </div>
    </div>
  );
};

export default TestimonialCard;
