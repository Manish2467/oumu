import React from 'react'
import { Hero, AboutUs, Services, Resources, Testimonials, Contact, Footer } from '../section';

const HomePage = () => {
    return (
        <div>
          <Hero />
          <AboutUs />
          <Services />
          <Resources />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      );
    }

export default HomePage