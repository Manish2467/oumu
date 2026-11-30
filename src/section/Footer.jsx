import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa"; // Removed FaTwitter
import { helpfulLinks, contactInfo, socialMediaIcons } from "../constants/index";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  const renderIcon = (iconName) => {
    if (iconName === "X") {
      return (
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M22 2H18.3L14 8.9L9.3 2H2L10 14.6L2 22H5.7L10.9 15.6L15.9 22H23L14.7 10.7L22 2ZM6.3 4H8.3L18 20H16L6.3 4ZM17.7 20L8 4H10L19.7 20H17.7Z" />
        </svg>
      );
    }
    const IconComponent = { FaFacebookF, FaInstagram, FaLinkedinIn }[iconName];
    return <IconComponent />;
  };

  return (
    <footer className="bg-gray-800 text-gray-400 py-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Column 1: OUMU */}
        <div>
          <h3 className="text-white text-3xl font-light mb-4">OUMU</h3>
          <p className="mb-6">
            At OUMU, we facilitate trading with Chinese manufacturing companies,
            effectively bridging global markets. Join us in our mission to
            connect businesses worldwide.
          </p>
          <div className="flex space-x-4">
            {socialMediaIcons.map((social) => (
              <a
                key={social.id}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-8 h-8 bg-gray-700 flex items-center justify-center rounded-full text-white ${social.hoverColor} transition`}
              >
                {renderIcon(social.icon)}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Helpful Links */}
        <div>
          <h3 className="text-white text-xl font-bold mb-4">Helpful Links</h3>
          <div className="h-1 w-5/6 bg-blue-500 mb-6" />
          <ul className="space-y-3">
            {helpfulLinks.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => {
                    navigate(item.link);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="text-gray-400 hover:text-blue-400 bg-transparent border-none cursor-pointer"
                >
                  {item.text}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Reach Us */}
        <div>
          <h3 className="text-white text-xl font-bold mb-4">Reach Us</h3>
          <div className="h-1 w-5/6 bg-blue-500 mb-6" />
          <ul className="space-y-3">
            {contactInfo.map((item, index) => (
              <li key={index} className="flex items-start">
                <item.icon className="text-blue-400 mr-3 mt-1" />
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-10 pt-4 text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} OUMU. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
