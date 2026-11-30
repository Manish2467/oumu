import React from "react";
import {contact} from '../assets';
import ContactForm from "../components/ContactForm";

const Contact = () => {
  return (
    <section className="pb-10 bg-blue-100 " id="contact">
      {/* Top Hero Section */}
      <div
        className="relative w-full bg-cover bg-center px-6 sm:px-16 lg:px-32"
        style={{
          backgroundImage: `url(${contact})`,
          height: "450px",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 pt-20 text-center max-w-4xl mx-auto text-white">
          {/* Subtitle */}
          <p className="text-blue-400 font-semibold text-lg mb-2">
            Connect with OUMU
          </p>

          {/* Title */}
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            Your Gateway to Global Trade
          </h2>
          <div className="h-1 w-auto bg-blue-500 mb-5" />

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-200">
            Explore the possibilities of international trade with OUMU. Whether
            you aim to expand your market reach or find reliable manufacturers,
            we’re here to guide you every step of the way.
          </p>
        </div>
      </div>
      {/* Contact Form Section */}
      <div className="relative z-20 mt-[-70px] max-w-6xl mx-auto px-6 sm:px-16 lg:px-32">
        <ContactForm />
      </div>
    </section>
  );
};

export default Contact;
