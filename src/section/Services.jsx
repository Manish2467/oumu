import React from "react";
import Card from "../components/Card";
import { cardDetails } from "../constants/index";
import { service } from "../assets";

const Services = () => {
  return (
    <div className="mb-10">
      {/* Background Section */}
      <div
        id="services"
        className="relative w-full bg-cover bg-center px-6 sm:px-16 lg:px-32"
        style={{
          backgroundImage: `url(${service})`,
          height: "450px",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 pt-20 text-center max-w-4xl mx-auto text-white">
          {/* Subtitle */}
          <p className="text-blue-400 font-semibold text-lg mb-2">
            Unlocking Global Trade Opportunities
          </p>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Connecting Businesses Across Borders
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-md text-gray-200">
            OUMU is committed to facilitating smooth transactions between
            businesses and Chinese manufacturers. Our expert services are
            tailored to meet your sourcing needs, enabling you to discover
            quality products efficiently.
          </p>
        </div>
      </div>

      {/* Services Cards */}
      <div className="relative md:mt-0 lg:-mt-28 px-6 sm:px-16 lg:px-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 max-w-screen-xl mx-auto">
          {cardDetails.map((card, index) => (
            <Card
              key={index}
              icon={<card.icon size={28} />}
              title={card.title}
              description={card.description}
              bgColor={card.bgColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
