import React from "react";
import PageHeader from "../components/PageHeader";
import { Footer, Product, ProductCarousel } from "../section";
import { productDetails, productsImages } from "../constants";

const ProductsPage = () => {
  return (
    <div className="w-full min-h-screen">
      <section className="pb-10">
        <PageHeader
          title="Our Products"
          subtitle="Oumu International Trading Co.,Ltd aims to find high-quality factories across China to provide our customers with cost-effective products and services."
          mobileBg="bg-[#a2d9ff]"
          svgFill="#a2d9ff"
          showContactUs={true}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Carousel */}
            <div className="lg:top-24 h-fit">
              <ProductCarousel images={productsImages} />
            </div>

            {/* Right Column - Product Details */}
            <div className="space-y-12">
              <div className="space-y-8">
                <h2 className="text-3xl font-bold text-cyan-700">
                  Why Choose Our Products?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {productDetails.map((products, index) => (
                    <div
                      key={index}
                      className="flex items-start space-x-4 p-4 bg-white rounded-lg shadow-sm"
                    >
                      <products.icon className="w-8 h-8 text-blue-600 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {products.title}
                        </h3>
                        <p className="text-gray-600 mt-1">
                          {products.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Product Section */}
      <Product />

      <Footer />
    </div>
  );
};

export default ProductsPage;
