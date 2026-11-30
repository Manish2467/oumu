import React from "react";
import Card from "../components/Card";
import { corePrinciples } from "../constants";
import { principle } from "../assets";

const Principles = () => {
  return (
    <section className="relative pb-16 bg-blue-100">
      {/* Background Image */}
      <div
        className="relative w-full bg-cover bg-center"
        style={{
          backgroundImage: `url(${principle})`,
          height: "500px",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Description Content */}
        <div className="relative z-10 pt-20 text-center max-w-4xl mx-auto text-white">
          <p className="text-blue-400 font-semibold text-lg mb-2">
            Guiding Our Business Philosophy
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Our 6 Key Principles
          </h2>
          <div className="h-1 w-auto bg-blue-500 mb-5" />
          <p className="text-lg sm:text-xl text-gray-200">
            As one of the many trading companies in Yiwu, we always adhere to
            six principles: simplicity, priority, win-win, efficiency,
            responsibility, and details. We believe quality customers will recognize and
            support our philosophy.
          </p>
        </div>
      </div>

      {/* Principle Cards */}
      <div className="relative -mt-28 px-6 sm:px-16 lg:px-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-screen-xl mx-auto">
          {corePrinciples.map((principle, index) => (
            <Card
              key={index}
              icon={principle.icon}
              title={principle.title}
              description={principle.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Principles;