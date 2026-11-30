import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { tradeImage } from "./images";

const items = [
  { tag: "01 / Coordination", title: "Import-Export Support", text: "Help with trade logistics and product delivery." },
  { tag: "02 / People", title: "Dedicated Support", text: "A team to guide your trade and answer questions." },
  { tag: "03 / Perspective", title: "Market Insight", text: "Find opportunities in markets beyond your own." },
];

const Feature = () => (
  <section id="how-it-works" className="feature">
    <div className="feature-top">
      <div className="feature-text">
        <span className="eyebrow section-index">
          03 / Across borders <span>↘</span>
        </span>
        <div>
          <h2 className="display section-heading">
            The world moves. <span>Move with it.</span>
          </h2>
          <p>We simplify sourcing and trade logistics, helping you find opportunities in new markets.</p>
        </div>
        <div>
          <Link to="/#contact" className="pill-link">
            Discuss your requirements{" "}
            <span className="round-arrow">
              <ArrowUpRight />
            </span>
          </Link>
        </div>
      </div>
      <div className="feature-photo">
        <img src={tradeImage} alt="Shipping containers and cranes at a port" loading="lazy" />
      </div>
    </div>
    <div className="feature-list">
      {items.map((it) => (
        <article key={it.title} className="feature-item">
          <span className="micro">{it.tag}</span>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Feature;
