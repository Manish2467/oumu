import React from "react";
import hero from "../assets/hero.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col xl:flex-row justify-start items-start px-6 sm:px-16 lg:px-32 py-28">
        <div className="w-full xl:w-2/5 text-left max-w-4xl bg-slate-900 bg-opacity-80 p-8 rounded-lg">
          {/* Subtitle */}
          <p className="text-lg font-semibold text-blue-500">Explore OUMU</p>

          {/* Title */}
          <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Connecting You
            <br /> to Global <br /> Opportunities
          </h1>

          {/* Line Under Title */}
          <div className="mt-3 h-1 w-5/6 bg-blue-500" />

          {/* Description */}
          <p className="text-lg sm:text-xl text-white font-semibold mt-4 mb-8 max-w-sm sm:max-w-md">
            OUMU specializes in facilitating seamless trade between businesses
            and Chinese manufacturers. Our comprehensive import-export services
            are designed to simplify your sourcing journey, ensuring you access
            quality products at competitive prices. Whether you're a startup or
            an established company, we empower your success in expanding your
            market reach.
          </p>

          {/* Button */}
          <button className="bg-blue-600 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400">
            CONTACT US TODAY
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
