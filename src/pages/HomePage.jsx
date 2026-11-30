import React from "react";
import { Contact, Footer } from "../section";
import { Details, Feature, Gallery, Hero, Process, Services, Testimonials, Tools } from "../section/home";

const HomePage = () => (
  <main>
    <Hero />
    <Services />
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
