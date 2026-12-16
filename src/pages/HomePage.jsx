import React from "react";
import { Contact, Footer } from "../section";
import { Details, Feature, Gallery, Hero, Process, Services, Testimonials, Tools, Travel } from "../section/home";

const HomePage = () => (
  <main>
    <Hero />
    <Services />
    <Travel />
    <Feature />
    <Process />
    <Details />
    <Gallery />
    <Tools />
    <Testimonials />
    <Contact />
    <Footer />
  </main>
);

export default HomePage;
