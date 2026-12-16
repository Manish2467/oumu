import React from "react";
import { Contact, Footer } from "../section";
import { Details, Hero, Process, Services, Testimonials, Travel } from "../section/home";

const HomePage = () => (
  <main>
    <Hero />
    <Services />
    <Travel />
    <Details />
    <Process />
    <Testimonials />
    <Contact number="07" />
    <Footer />
  </main>
);

export default HomePage;
