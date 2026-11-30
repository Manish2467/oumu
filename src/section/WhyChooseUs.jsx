import React from "react";
import { items } from "../constants";

const WhyChooseUs = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center text-cyan-700 mb-12">
          Why Choose Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-gray-100 p-6 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-transform"
            >
              <div className="text-blue-600 text-3xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 text-center">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
