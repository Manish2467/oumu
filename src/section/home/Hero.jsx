import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plane, Ship, TrainFront, Truck } from "lucide-react";
import { heroImage } from "./images";

const modes = [
  [Ship, "Sea Freight"],
  [Plane, "Air Freight"],
  [TrainFront, "Rail Freight"],
  [Truck, "Door-to-Door Delivery"],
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
      <h2 className="hero-subheading">China sourcing &amp; shipping — from factory to your door.</h2>
      <p className="hero-intro">
        We connect you with Chinese manufacturers and coordinate trade from sourcing to delivery, making your next move
        simpler.
      </p>
      <div className="hero-actions">
        <Link to="/#contact" className="pill-link">
          Talk to OUMU{" "}
          <span className="round-arrow">
            <ArrowUpRight />
          </span>
        </Link>
        <div className="freight-modes" aria-label="Shipping options">
          {modes.map(([Icon, label]) => (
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
