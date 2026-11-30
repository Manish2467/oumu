import React from "react";
import ContactForm from "../components/ContactForm";
import { Eyebrow } from "../components/ui";

const Contact = ({ number = "08" }) => (
  <section id="contact" className="section-y bg-forest text-white">
    <div className="container-x">
      <Eyebrow light>{number} / Get in touch</Eyebrow>
      <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
        <h2 className="reveal h-display">Let's make<br /><em className="text-lime">connections.</em></h2>
        <p className="max-w-xs text-white/60">Tell us what you need. Whether you're a startup or an established company, we're here to guide you every step of the way.</p>
      </div>
      <ContactForm />
    </div>
  </section>
);

export default Contact;
