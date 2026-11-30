import React from "react";
import { galleryImages } from "./images";

const figures = [
  { src: galleryImages.sea, alt: "A cargo ship with containers navigates the vast open sea at dusk under a colorful sky.", caption: "Sea freight / Ocean routes" },
  { src: galleryImages.port, alt: "A cargo ship docked at the Port of Hamburg with cranes loading containers.", caption: "Port operations / Loading" },
  { src: galleryImages.road, alt: "A red truck transports a blue cargo container on a scenic, tree-lined road.", caption: "Containers / Consolidated cargo" },
];

const Gallery = () => (
  <section id="warehouse" className="gallery">
    <div className="wrap">
      <div className="gallery-heading">
        <div>
          <span className="micro">05 / Visual gallery</span>
          <h2 className="display section-heading">Trade, in motion.</h2>
        </div>
        <p>Sourcing and logistics, from port to road.</p>
      </div>
      <div className="gallery-grid">
        {figures.map((f) => (
          <figure key={f.caption} className="gallery-figure">
            <img src={f.src} alt={f.alt} loading="lazy" />
            <figcaption>{f.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
