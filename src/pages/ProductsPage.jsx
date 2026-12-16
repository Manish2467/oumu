import React from "react";
import { productDetails, productShowcase } from "../constants";
import { product } from "../assets";
import { Contact, Footer, Product, ProductCarousel } from "../section";
import PageHeader from "../components/PageHeader";
import { Eyebrow } from "../components/ui";

const ProductsPage = () => (
  <main>
    <PageHeader
      eyebrow="Our products"
      title="Sourced in China,"
      accent="built for your market."
      image={product}
      subtitle="Oumu International Trading Co., Ltd aims to find high-quality factories across China to provide our customers with cost-effective products and services."
    />

    <section className="section-y bg-cream">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
        <ProductCarousel items={productShowcase} />
        <div>
          <Eyebrow>01 / Why our products</Eyebrow>
          <h2 className="reveal h-display mb-10">Why choose <em>our products?</em></h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {productDetails.map((d) => (
              <div key={d.title} className="panel reveal p-5">
                <d.icon className="mb-4 h-7 w-7 text-forest" />
                <h3 className="mb-1 text-lg font-display font-extrabold tracking-[-0.05em]">{d.title}</h3>
                <p className="text-sm text-moss">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <Product />
    <Contact number="03" />
    <Footer />
  </main>
);

export default ProductsPage;
