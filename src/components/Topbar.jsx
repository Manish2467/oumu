import React from "react";

const TopBar = () => {
  return (
    <div className="bg-gradient-to-r from-gray-800 via-gray-800 to-blue-900 text-white text-sm py-2 px-4 flex justify-center">
      <div className="w-full max-w-screen-xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
          {/* Left Section */}
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-4 gap-y-1">
            <div className="inline-flex items-center space-x-1 whitespace-nowrap">
              <i className="fas fa-envelope text-xs"></i>
              <span className="text-xs sm:text-sm">info@oumutradings.com</span>
            </div>

            <div className="hidden sm:block h-4 w-px bg-slate-100"></div>

            <div className="inline-flex items-center space-x-1 text-center sm:text-left">
              <i className="fas fa-map-marker-alt text-xs"></i>
              <span className="text-xs sm:text-sm break-words max-w-[200px] sm:max-w-none">
                Yiwu, Jinhua City, Zhejiang Province
              </span>
            </div>
          </div>

          {/* Right Section - Social Media Icons */}
          <div className="flex space-x-4">
            {[
              {
                network: "facebook",
                link: "https://www.facebook.com/profile.php?id=61564227556743&mibextid=wwXIfr",
              },
              { network: "x", link: "#" },
              {
                network: "instagram",
                link: "https://www.instagram.com/oumuinternational/",
              },
              { network: "linkedin", link: "#" },
            ].map(({ network, link }) => (
              <a
                key={network}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-6 h-6 rounded-full justify-center items-center hover:opacity-75 transition hidden sm:flex ${
                  network === "facebook"
                    ? "bg-blue-600"
                    : network === "x"
                    ? "bg-black"
                    : network === "instagram"
                    ? "bg-pink-500"
                    : "bg-blue-700"
                }`}
                aria-label={network.charAt(0).toUpperCase() + network.slice(1)}
              >
                {network === "x" ? (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M22 2H18.3L14 8.9L9.3 2H2L10 14.6L2 22H5.7L10.9 15.6L15.9 22H23L14.7 10.7L22 2ZM6.3 4H8.3L18 20H16L6.3 4ZM17.7 20L8 4H10L19.7 20H17.7Z" />
                  </svg>
                ) : (
                  <i className={`fab fa-${network} text-white text-xs`} />
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
