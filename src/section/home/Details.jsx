import React from "react";

const details = [
  { tag: "01 / Clarity", title: "Clear Pricing", text: "See costs upfront, without hidden fees." },
  { tag: "02 / Connection", title: "Strong Partnerships", text: "Long-term client and partner relationships support shared growth." },
  { tag: "03 / Visibility", title: "Eyes on Every Order", text: "Photos, videos and inspection reports at every stage." },
];

const Details = () => (
  <section id="principles" className="principles">
    <div className="wrap">
      <div className="principles-head">
        <span className="eyebrow section-index">
          04 / How we work <span>↘</span>
        </span>
        <h2 className="display section-heading">The details that make a difference.</h2>
      </div>
      <div className="principle-list">
        {details.map((d) => (
          <article key={d.title} className="principle">
            <span className="micro">{d.tag}</span>
            <div>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Details;
