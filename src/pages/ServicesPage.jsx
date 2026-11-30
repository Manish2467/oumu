import React from "react";
import { services } from "../constants";
import Card from "../components/Card";
import { CarouselSlider, Footer, Product } from "../section";
import ContactUs from "../components/ContactUs";
import PageHeader from "../components/PageHeader";

const ServicesPage = () => {
  return (
    <div className="w-full min-h-screen">
      {/* Services Section */}
      <section className="pb-10">
        <PageHeader
          title="Our Services"
          subtitle="Explore the range of services we offer to streamline your business
              operations and ensure success in international trade."
          mobileBg="bg-[#a2d9ff]"
          svgFill="#a2d9ff"
          showContactUs={true}
        />

        {/* Carousel Slider placed below header */}
        <div className="relative lg:-mt-32 md:-mt-20 sm:-mt-10 z-0">
          <CarouselSlider />
        </div>

        {/* Services Grid */}
        <div className="w-full px-4 sm:px-6 lg:px-16 py-12 flex flex-col items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-screen-xl">
            {services.map((service) => (
              <Card
                key={service.id}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>
      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default ServicesPage;
