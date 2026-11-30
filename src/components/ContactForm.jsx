import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { contactform } from "../assets";

const ContactForm = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 bg-white shadow-2xl rounded-2xl overflow-hidden transition-transform duration-300 hover:shadow-[0_10px_25px_rgba(0,0,0,0.4)]">
      {/* Left Section */}
      <div
        className="relative p-8 text-white flex flex-col justify-center"
        style={{
          backgroundImage: `url(${contactform})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10">
          <h3 className="text-xl sm:text-2xl font-bold mb-6">
            Reach Out to Us
          </h3>
          <p className="text-3xl mb-1">
            <strong>Contact Information</strong>
          </p>
          <div className="h-1 w-auto bg-blue-500 mb-6" />
          <p className="flex items-center mb-2">
            <FaPhoneAlt className="mr-3 text-white" />
            (+86) 1500-1982-723
          </p>
          <p className="flex items-center mb-2">
            🇩🇪 <span className="ml-3">+49-162 9650322</span>
          </p>
          <p className="flex items-center mb-2">
            🇺🇸 <span className="ml-3">+1 (512) 792-6110</span>
          </p>
          <p className="flex items-center mb-2">
            <FaEnvelope className="mr-3 text-white" />
            info@oumutradings.com
          </p>
          <p className="flex items-center mb-2">
            <FaMapMarkerAlt className="mr-3 text-white" />
            Yiwu, Jinhua City, Zhejiang Province
          </p>
          <p className="flex items-center mb-2">
            <FaClock className="mr-3 text-white" />
            Mon - Fri: 9:00am - 5:00pm
          </p>
        </div>
      </div>

      {/* Right Section (Form) */}
      <div className="p-8">
        <h3 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6">
          Get in Touch
        </h3>
        <form className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-600 mb-1"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-600 mb-1"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-gray-600 mb-1"
            >
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your phone number"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-gray-600 mb-1"
            >
              Your Message
            </label>
            <textarea
              id="message"
              rows="4"
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your message"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Contact Us
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
