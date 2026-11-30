import React from "react";
import { product } from "../assets";
import { Footer, Product } from "../section";
import PageHeader from "../components/PageHeader";

const ProductsPage = () => (
  <main>
    <PageHeader
      eyebrow="Our products"
      title="Sourced in China,"
      accent="built for your market."
      image={product}
      subtitle="Oumu International Trading Co., Ltd aims to find high-quality factories across China to provide our customers with cost-effective products and services."
    />

    <Product />
    <Footer />
  </main>
);

export default ProductsPage;
