import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { contact } from "../constants/site";
import { PhoneLink } from "../components/Flag";

const FIELDS = [
  { id: "brief-name", name: "name", label: "Full name *", required: true, autoComplete: "name", placeholder: "Your name" },
  { id: "brief-email", name: "email", label: "Email address *", type: "email", required: true, autoComplete: "email", placeholder: "you@company.com" },
  { id: "brief-phone", name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "Optional" },
  { id: "brief-product", name: "product", label: "Product or category", placeholder: "What would you like to source?" },
  { id: "brief-quantity", name: "quantity", label: "Estimated quantity", placeholder: "Optional" },
  { id: "brief-destination", name: "destination", label: "Destination", placeholder: "City or country" },
];

/**
 * "Let's make connections." contact section.
 * The Canva original saved enquiries through Canva's dataSdk, which only exists inside Canva.
 * Here the form opens the visitor's email app with the enquiry pre-written to OUMU.
 * ?product= and ?service= in the URL pre-fill the form (used by links across the site).
 */
const Contact = ({ number = "08" }) => {
  const [params] = useSearchParams();
  const form = useRef(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const f = form.current;
    if (!f) return;
    const product = params.get("product");
    const service = params.get("service");
    if (product) f.elements.product.value = product;
    if (service && !f.elements.details.value) f.elements.details.value = `I'm interested in: ${service}\n\n`;
  }, [params]);

  const onSubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget));
    const lines = [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.phone && `Phone: ${v.phone}`,
      v.product && `Product or category: ${v.product}`,
      v.quantity && `Estimated quantity: ${v.quantity}`,
      v.destination && `Destination: ${v.destination}`,
      "",
      v.details,
    ].filter((l) => l !== "" && l != null && l !== false);
    const subject = `Enquiry${v.product ? ` — ${v.product}` : ""} from ${v.name}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setStatus(`Your email app should open with the enquiry ready to send. If it doesn't, email ${contact.email}.`);
  };

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="contact-head">
          <div>
            <span className="micro">{number} / Connect with OUMU</span>
            <h2 className="display section-heading">
              Let&apos;s make <span>connections.</span>
            </h2>
          </div>
          <p>Tell us what you need to source or where you want to trade next.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-details">
            <span className="micro">Reach out to us</span>
            <h3>Contact information</h3>
            <p className="detail-caption">Phone</p>
            {contact.phones.map((p) => (
              <PhoneLink key={p.tel} phone={p} className="phone-link" />
            ))}
            <p className="detail-caption">Email</p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p className="detail-caption">Location</p>
            <span>{contact.location}</span>
            <p className="detail-caption">Hours</p>
            <span>{contact.hours}</span>
          </div>
          <div className="form-shell">
            <span className="micro">Inquiry area</span>
            <h3>Tell us about your request.</h3>
            <p>Send your enquiry and OUMU will follow up using the contact details you provide.</p>
            <form ref={form} onSubmit={onSubmit}>
              <div className="fields">
                {FIELDS.map(({ label, ...f }) => (
                  <div className="field" key={f.id}>
                    <label htmlFor={f.id}>{label}</label>
                    <input {...f} type={f.type || "text"} />
                  </div>
                ))}
                <div className="field full">
                  <label htmlFor="brief-details">Your message *</label>
                  <textarea id="brief-details" name="details" required placeholder="Tell us about your requirements" />
                </div>
              </div>
              <button className="submit-button" type="submit">
                <span>Send enquiry</span>
                <ArrowUpRight />
              </button>
            </form>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
