import React from "react";
import { qr1, qr2 } from "../assets";
import { Footer, Principles, WhyChooseUs } from "../section";
import PageHeader from "../components/PageHeader";

const AboutUs = () => {
  return (
    <section className="w-full min-h-screen bg-gray-50 text-gray-900">
      {/* Header Section */}
      <div className="pb-10">
        <PageHeader
          title="About Us"
          subtitle={
            <>
              Oumu International Trading Co., Ltd <br />
              义乌市欧暮国际贸易有限公司
            </>
          }
          mobileBg="bg-[#a2d9ff]"
          svgFill="#a2d9ff"
          showContactUs={true}
        />
      </div>
      {/* Company Overview */}
      <section className="py-10">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-4">Company Overview</h2>
            <p className="leading-relaxed mb-4">
              Oumu International Trading Co.,Ltd is an international trading
              company with offices in Yiwu, founded in 2024. We aim to find
              high-quality factories across China to provide our customers with
              cost-effective products and services. Our six key principles drive
              our mission and values.
            </p>
            <p className="leading-relaxed">
              Yiwu is a major manufacturing center in China and home to
              high-tech companies. With over 65,000 wholesale stores, it offers
              a one-stop shopping experience with factory prices and fast
              delivery.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            <p className="mb-2">
              <strong>Address:</strong> Room 301, Unit 5, Building 42, Yinhai
              Third District, Futian Street, Yiwu City, Zhejiang Province, China
              <br className="mb-1" />
              <strong>地址:</strong> 中国浙江省金华市义乌市银海三区42栋5单元301
            </p>
            <p className="mb-2">
              <strong>Tel:</strong> +86 15001982723
            </p>
            <p className="mb-4">
              <strong>Email:</strong> info@oumutradings.com
            </p>
            {/* QR Code Section */}
            <div className="flex flex-row items-center gap-4 mt-6">
              <div className="w-24 h-24 bg-gray-200 flex items-center justify-center border border-gray-300">
                <img
                  src={qr1}
                  alt="QR code1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-24 h-24 bg-gray-200 flex items-center justify-center border border-gray-300">
                <img
                  src={qr2}
                  alt="QR code2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Principles Section */}
      <Principles />

      {/* Footer Section */}
      <Footer />
    </section>
  );
};

export default AboutUs;
