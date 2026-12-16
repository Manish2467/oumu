import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BedDouble, Building2, Car, Languages, Plane } from "lucide-react";
import { TRAVEL_PATH, travelImages, travelIntro, travelRoutes } from "../../constants/travel";

const highlights = [
  [Plane, "Flights"],
  [BedDouble, "Hotels"],
  [Car, "Transport"],
  [Languages, "Interpreters"],
  [Building2, "Factory & market visits"],
];

/** Homepage band introducing the China–Nepal business travel service. */
const Travel = () => (
  <section id="business-travel" className="relative overflow-hidden bg-forest text-white" aria-labelledby="travel-title">
    <img src={travelImages.band} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover brightness-[.45]" />
    <div className="absolute inset-0 bg-[linear-gradient(90deg,#081810ee_0%,#08181099_60%,#08181040_100%)]" />
    <div className="wrap relative section-y">
      <span className="micro text-lime">New / China–Nepal business travel ↘</span>
      <h2 id="travel-title" className="display reveal mt-6 max-w-4xl text-[clamp(44px,6.5vw,100px)] leading-[0.98]">
        Explore China.{" "}
        <span className="font-serif font-normal italic tracking-[-0.09em] text-lime">Grow your business.</span>
      </h2>
      <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-[#f3f4ed]">
        {travelIntro.lead}
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm" aria-label="Included in your trip">
        {highlights.map(([Icon, label]) => (
          <li key={label} className="flex items-center gap-2 text-white/85">
            <Icon aria-hidden="true" className="h-4 w-4 text-lime" />
            {label}
          </li>
        ))}
      </ul>
      <p className="micro mt-10 text-white/60">
        Routes: {travelRoutes.slice(0, 4).map((r) => r.stops[1]).join(" · ")} · Multi-city — from Kathmandu
      </p>
      <Link to={TRAVEL_PATH} className="pill-link mt-6">
        Explore business travel{" "}
        <span className="round-arrow">
          <ArrowUpRight />
        </span>
      </Link>
    </div>
  </section>
);

export default Travel;
