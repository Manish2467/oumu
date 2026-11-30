import React from "react";
import { testimonials } from "../constants";
import TestimonialCard from "../components/TestimonialCard";

const Testimonials = () => {
  return (
    <section id="testimonials" className="mb-10 px-6 sm:px-16 lg:px-32 pt-14">
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto text-white">
        {/* Subtitle */}
        <p className="text-blue-600 font-semibold text-lg mb-4">
          What Our Clients Say
        </p>

        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4 text-gray-900">
          Client Testimonials
        </h2>
        <div className="h-1 w-auto bg-blue-500 mb-5" />
      </div>

      {/* Testimonials Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 max-w-screen-xl mx-auto">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
