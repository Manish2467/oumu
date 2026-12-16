import React, { useState } from "react";
import { galleryImages, travelStepImages } from "./images";

// One photo per step. The tabs switch between the two journeys.
const tracks = {
  sourcing: {
    label: "Sourcing & shipping",
    intro: "From the factory floor to your door, step by step.",
    steps: [
      { src: galleryImages.factory, alt: "A worker operating a printing machine on a factory production line.", title: "Source", text: "We visit factories and compare suppliers." },
      { src: galleryImages.inspect, alt: "Two warehouse staff inspecting materials before dispatch.", title: "Inspect", text: "Goods are checked against your approved sample." },
      { src: galleryImages.pack, alt: "Workers packing products into labelled cardboard cartons.", title: "Pack", text: "Orders are packed, labelled and consolidated." },
      { src: galleryImages.port, alt: "A cargo ship at port with cranes loading containers.", title: "Load", text: "Containers are loaded at the port." },
      { src: galleryImages.sea, alt: "A container ship sailing on the open sea at dusk.", title: "Ship", text: "Moved by sea, air or rail." },
      { src: galleryImages.road, alt: "A truck carrying a shipping container along a tree-lined road.", title: "Deliver", text: "Trucked to your warehouse or door." },
    ],
  },
  travel: {
    label: "Business travel",
    intro: "From your first call in Kathmandu to your order on its way.",
    steps: [
      { src: travelStepImages.enquire, alt: "A businessman on a phone call taking notes at his laptop.", title: "Enquire", text: "Tell us your dates, cities and goals." },
      { src: travelStepImages.paperwork, alt: "A hand signing travel paperwork at a desk.", title: "Plan & paperwork", text: "Your itinerary and invitation letter, prepared." },
      { src: travelStepImages.fly, alt: "An airplane wing above the clouds, seen from a window seat.", title: "Fly", text: "Flights, hotel and airport pickup arranged." },
      { src: travelStepImages.fair, alt: "Visitors walking between stands in a large trade fair hall.", title: "Visit fairs & markets", text: "Trade fairs and wholesale markets, with an interpreter." },
      { src: travelStepImages.meet, alt: "Two businessmen shaking hands across a meeting table.", title: "Meet suppliers", text: "Factory visits and business meetings." },
      { src: galleryImages.port, alt: "A cargo ship at port with cranes loading containers.", title: "Order & ship", text: "We inspect your order and ship it to you." },
    ],
  },
};

const Process = () => {
  const [track, setTrack] = useState("sourcing");
  const { steps, intro } = tracks[track];

  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="wrap">
        <span className="eyebrow">05 / How it works</span>
        <div className="process-head">
          <div>
            <h2 id="process-title" className="display section-heading">
              How it <em>works.</em>
            </h2>
            <p className="process-intro">{intro}</p>
          </div>
          <div className="process-tabs" role="tablist" aria-label="Choose a service">
            {Object.entries(tracks).map(([id, t]) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`process-tab-${id}`}
                aria-selected={track === id}
                aria-controls="process-panel"
                className={track === id ? "active" : ""}
                onClick={() => setTrack(id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <ol id="process-panel" role="tabpanel" aria-labelledby={`process-tab-${track}`} className="journey journey-dark" key={track}>
          {steps.map((s, i) => (
            <li key={s.title} className="journey-step">
              <figure>
                <img src={s.src} alt={s.alt} loading="lazy" />
                <span className="journey-no">{String(i + 1).padStart(2, "0")}</span>
              </figure>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
