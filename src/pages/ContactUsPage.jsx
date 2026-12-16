import React from "react";
import { contact as contactImg } from "../assets";
import { Contact, ContactUsMainContent, Footer } from "../section";
import { Tools } from "../section/home";
import PageHeader from "../components/PageHeader";

const ContactUsPage = () => (
  <main>
    <PageHeader
      eyebrow="Contact us"
      title="Your gateway to"
      accent="global trade."
      image={contactImg}
      subtitle="Our customers are very important to us. We listen patiently and understand your needs to provide highly personal, tailor-made service that matches exactly what you require."
    />
    <ContactUsMainContent />
    <Contact number="02" />
    <Tools number="03" />
    <Footer />
  </main>
);

export default ContactUsPage;
