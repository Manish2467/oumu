import React from "react";
import {about} from "../assets/";
import Card from "../components/Card";
import { aboutUs } from "../constants";

const AboutUs = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen bg-gray-50 px-6 sm:px-10 lg:px-16 xl:px-32 py-12 flex flex-col justify-between"
    >
      {/* Top Section */}
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-screen-xl mx-auto">
        {/* Left Section: Image */}
        <div className="relative w-full lg:w-1/2">
          <img
            src={about}
            alt="Global Trade"
            className="w-full rounded-lg shadow-lg"
          />
          {/* Bridging Global Markets Block */}
          <div className="absolute bottom-[-4rem] left-6 sm:left-12 lg:left-16 bg-blue-500 border-white border-[5px] text-white p-6 rounded-md shadow-lg h-48 sm:h-56 w-48 sm:w-56">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold leading-tight">
              Bridging <br /> Global Markets
            </h3>
            <p className="text-sm sm:text-base mt-2">
              Your Gateway to Import-Export Success
            </p>
          </div>
        </div>

        {/* Right Section: Content */}
        <div className="w-full mt-16 lg:mt-0 lg:w-1/2 flex flex-col gap-4 text-center lg:text-left">
          <p className="text-blue-500 font-semibold text-base lg:text-lg">
            DISCOVER OUMU
          </p>
          <h1 className="text-2xl sm:text-4xl xl:text-5xl font-bold text-gray-800 leading-snug">
            Empowering Your <br /> Business through <br /> Global Trade
          </h1>
          <div className="h-1 w-5/6 bg-blue-500 mx-auto lg:mx-0 mb-2" />
          <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
            OUMU excels in bridging the gap between international businesses and
            Chinese manufacturers, streamlining the import-export process. Our
            tailored solutions simplify your sourcing needs, allowing you to
            access high-quality products effortlessly. With our expertise, we
            help businesses of all sizes tap into new markets and enhance their
            competitive edge.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="mt-24 flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-screen-xl mx-auto">
          {aboutUs.map((item) => (
            <Card
              key={item.id}
              icon={item.icon}
              title={item.title}
              description={item.description}
              bgColor="none"
            />
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-10 flex items-center justify-center">
        <button className="bg-blue-600 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400">
          Reach Out to Us
        </button>
      </div>
    </section>
  );
};

export default AboutUs;
