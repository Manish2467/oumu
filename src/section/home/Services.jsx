import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const services = [
  { title: "Product Sourcing", text: "We match your brief with vetted makers and negotiate price, MOQ and lead time." },
  { title: "Supplier Verification", text: "Factory visits confirm you’re dealing with the maker, not a middleman." },
  { title: "Quality Inspection", text: "We check production against your approved sample before payment and loading." },
  { title: "Consolidation & Shipping", text: "We combine supplier orders into one sea, air or rail shipment." },
  { title: "Market Research", text: "Pricing, trends and new suppliers so you launch with real cost data." },
];

const Services = () => (
  <section id="services" className="services">
    <div className="wrap">
      <div className="services-head">
        <span className="eyebrow section-index">
          02 / Our services <span>↘</span>
        </span>
        <div>
          <h2 className="display section-heading">
            From first search to <span>forward motion.</span>
          </h2>
          <p className="services-intro">The sourcing, checks and logistics behind confident trade.</p>
        </div>
      </div>
      <div className="service-list">
        {services.map((s, i) => (
          <Link key={s.title} to={`/?service=${encodeURIComponent(s.title)}#contact`} className="service-row" aria-label={`Enquire about ${s.title}`}>
            <span className="service-number">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
