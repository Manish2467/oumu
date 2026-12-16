import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plane, Search, ShieldCheck, Ship } from "lucide-react";
import { heroImage } from "./images";
import { TRAVEL_PATH } from "../../constants/travel";

// What OUMU does, shown as icon chips under the hero buttons.
const offers = [
  [Search, "Product sourcing"],
  [ShieldCheck, "Quality inspection"],
  [Ship, "Sea, air & rail freight"],
  [Plane, "Business travel to China"],
];

const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero-image-side">
      <img
        src={heroImage}
        alt="Industrial port with cargo ships and cranes at sunset, Container Terminal Altenwerder."
        fetchPriority="high"
      />
    </div>
    <div className="wrap hero-top eyebrow" />
    <div className="wrap hero-main">
      <h1 id="hero-title" className="display">
        Trade without <span>the distance.</span>
      </h1>
      <h2 className="hero-subheading">China sourcing, shipping &amp; business travel — all with one partner.</h2>
      <p className="hero-intro">
        We connect you with Chinese manufacturers, coordinate trade from sourcing to delivery, and organize business
        trips from Nepal to China, from flights and hotels to factory visits.
      </p>
      <div className="hero-actions">
        <Link to="/#contact" className="pill-link">
          Talk to OUMU{" "}
          <span className="round-arrow">
            <ArrowUpRight />
          </span>
        </Link>
        <Link to={TRAVEL_PATH} className="hero-secondary">
          Plan a China trip ↗
        </Link>
      </div>
      <div className="hero-actions hero-offers">
        <div className="freight-modes" aria-label="What we do">
          {offers.map(([Icon, label]) => (
            <span key={label} className="freight-mode">
              <Icon aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
    <div className="wrap hero-bottom">
      <span className="image-stamp">Across borders. Closer to possibility.</span>
      <a href="#services" className="eyebrow">Scroll to explore ↓</a>
    </div>
  </section>
);

export default Hero;
