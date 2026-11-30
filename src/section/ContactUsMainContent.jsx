import React from "react";
import { qr1, qr2 } from "../assets";

const ContactUsMainContent = () => {
  return (
    <div className="max-w-7xl mx-auto pb-10 mt-3 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side - Description */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-cyan-800">
            Why Choose Yiwu & Oumu International Trading?
          </h2>

          <div className="space-y-4 text-gray-700">
            <p className="text-lg">
              Yiwu International Trade Market, the world's largest wholesale
              market with over 65,000 stores, offers:
            </p>

            <ul className="list-disc pl-6 space-y-3">
              <li>
                One-stop shopping across 1901 categories at factory prices
              </li>
              <li>Small quantity orders with mixed-container options</li>
              <li>Fast delivery (most products shipped within 1 week)</li>
              <li>Professional quality control & payment protection</li>
              <li>Certification documentation support</li>
            </ul>

            <p className="text-lg pt-4">
              Oumu International Trading Co., Ltd (established 2024) operates on
              six core principles:
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-cyan-50 rounded-lg">Simplicity</div>
              <div className="p-3 bg-cyan-50 rounded-lg">Priority</div>
              <div className="p-3 bg-cyan-50 rounded-lg">Win-Win</div>
              <div className="p-3 bg-cyan-50 rounded-lg">Efficiency</div>
              <div className="p-3 bg-cyan-50 rounded-lg">Responsibility</div>
              <div className="p-3 bg-cyan-50 rounded-lg">Details</div>
            </div>

            <p className="text-lg">
              We focus on process excellence rather than pushing orders,
              believing that perfect solutions naturally lead to successful
              transactions.
            </p>
          </div>
        </div>

        {/* Right Side - Contact Details & QR Codes */}
        <div className="p-8 bg-slate-50">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-cyan-800 mb-4">
                Contact Details
              </h3>
              <div className="space-y-2">
                <p className="flex items-center">
                  <i className="fas fa-map-marker-alt mr-2 text-cyan-700"></i>
                  Yiwu International Trade Market, Zhejiang, China
                </p>
                <p className="flex items-center">
                  <i className="fas fa-phone-alt mr-2 text-cyan-700"></i>
                  (+86) 1500-1982-723 (24/7 Available)
                </p>
                <p className="flex items-center font-bold text-cyan-700">
                  🇩🇪 <span className="ml-2 text-black font-normal">+49-162 9650322</span>
                </p>
                <p className="flex items-center font-bold text-cyan-700">
                  🇺🇸 <span className="ml-2 text-black font-normal">+1 (512) 792-6110</span>
                </p>
                <p className="flex items-center">
                  <i className="fas fa-envelope mr-2 text-cyan-700"></i>
                  info@oumutradings.com
                </p>
              </div>
            </div>

            <div className="border-t pt-8">
              <h3 className="text-xl font-semibold text-cyan-800 mb-4">
                Scan to Connect
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <img
                    src={qr2}
                    alt="WhatsApp QR Code"
                    className="mx-auto w-48 h-48 object-contain mb-2"
                  />
                  <span className="text-sm text-gray-600">
                    WhatsApp Business
                  </span>
                </div>
                <div className="text-center">
                  <img
                    src={qr1}
                    alt="WeChat QR Code"
                    className="mx-auto w-48 h-48 object-contain mb-2"
                  />
                  <span className="text-sm text-gray-600">WeChat Official</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUsMainContent;
