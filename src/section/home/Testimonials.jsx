import React from "react";

const quotes = [
  { text: "OUMU connected us with reliable Chinese manufacturers and helped secure quality products at competitive prices.", name: "Sarah Thompson", role: "Operations Manager" },
  { text: "OUMU guided us at every step, giving us confidence in our decisions as we expanded.", name: "Daniel Chen", role: "Import Specialist" },
  { text: "OUMU connected us with excellent manufacturers and kept communication clear throughout.", name: "Jessica Liu", role: "Business Owner" },
];

const Testimonials = () => (
  <section id="testimonials" className="testimonials">
    <div className="wrap">
      <span className="micro">07 / What our clients say</span>
      <h2 className="display section-heading">A connection worth talking about.</h2>
      <div className="quotes">
        {quotes.map((q) => (
          <figure key={q.name} className="quote">
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>{q.text}</blockquote>
            <figcaption>
              <strong>{q.name}</strong>
              {q.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
