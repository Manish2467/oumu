import React from "react";
import { travelRoutes, travelRoutesIntro } from "../../constants/travel";
import RouteTicket from "../../components/RouteTicket";

/** Homepage section: China–Nepal business travel routes as boarding-pass tickets. */
const Travel = () => (
  <section id="business-travel" className="section-y bg-forest text-white" aria-labelledby="travel-title">
    <div className="wrap">
      <span className="micro text-lime">03 / China–Nepal business travel ↘</span>
      <div className="mb-12 mt-6 grid items-end gap-5 md:grid-cols-[1fr_minmax(0,28rem)]">
        <h2 id="travel-title" className="display reveal m-0 text-[clamp(36px,4.5vw,64px)] leading-none">
          Our China business{" "}
          <span className="font-serif font-normal italic tracking-[-0.09em] text-lime">travel routes.</span>
        </h2>
        <p className="text-white/70">{travelRoutesIntro}</p>
      </div>
      <div className="ticket-grid">
        {travelRoutes.map((r, i) => (
          <RouteTicket key={r.title} route={r} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Travel;
