import React from "react";
import { resourceImages } from "../constants";

const Resources = () => {
  return (
    <section className="mb-10">
      {/* Background Section */}
      <div
        id="blog"
        className="relative w-full px-6 sm:px-10 lg:px-16 xl:px-32 bg-blue-100 py-12"
      >
        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <p className="text-blue-600 font-semibold text-base lg:text-lg mb-4">
            Discover Our Creative Portfolio
          </p>
          <h2 className="text-2xl sm:text-3xl xl:text-4xl font-bold leading-tight mb-2 text-gray-900">
            Showcasing Our Expertise in Global Trade
          </h2>
          <div className="h-1 w-5/6 mx-auto bg-blue-500 mb-4" />
          <p className="text-sm sm:text-base lg:text-lg text-gray-700 mt-4">
            Our gallery features a selection of successful projects and
            collaborations that highlight OUMU's capacity to connect businesses
            with trusted Chinese manufacturers. Each image represents our
            commitment to facilitating efficient trade processes, ensuring
            quality products, and developing strong relationships across
            borders. Explore the potential of global markets through our work,
            and see how we can elevate your business.
          </p>
        </div>

        {/* Images Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 max-w-screen-xl mx-auto">
          {resourceImages.map((resource) => (
            <div
              key={resource.id}
              className="relative overflow-hidden rounded-lg shadow-lg"
            >
              <img
                src={resource.imgSrc}
                alt={resource.alt}
                className="w-full h-56 sm:h-60 md:h-64 lg:h-72 xl:h-80 object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resources;
