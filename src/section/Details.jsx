import React, { useState } from "react";
import { details } from "../constants/site";
import { Eyebrow } from "../components/ui";

const DetailCard = ({ d }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <article
      tabIndex={0}
      onClick={() => window.matchMedia("(hover: none)").matches && setFlipped((f) => !f)}
      className={`reveal group relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-[14px] border border-ink/10 p-6 outline-none transition duration-500 ease-out hover:-translate-y-1.5 hover:bg-forest hover:text-white focus-visible:bg-forest focus-visible:text-white md:min-h-[340px] ${
        flipped ? "-translate-y-1.5 bg-forest text-white" : "bg-paper"
      }`}
    >
      <span className={`absolute left-6 top-6 text-[11px] uppercase tracking-[0.14em] transition-colors group-hover:text-white/60 ${flipped ? "text-white/60" : "text-moss"}`}>
        {d.tag}
      </span>
      <h3 className="mb-2 text-2xl font-medium tracking-[-0.02em]">{d.title}</h3>
      <p className={`text-sm transition-colors group-hover:text-white/60 ${flipped ? "text-white/60" : "text-moss"}`}>{d.text}</p>
      <div className={`collapse-y hover-open ${flipped ? "is-open" : ""}`}>
        <div>
          <p className="mt-4 border-t border-white/10 pt-4 text-sm text-lime">{d.more}</p>
        </div>
      </div>
    </article>
  );
};

const Details = () => (
  <section id="details" className="section-y bg-cream">
    <div className="container-x">
      <Eyebrow>04 / Why OUMU</Eyebrow>
      <h2 className="reveal h-display ml-auto max-w-[820px]">
        The details that make
        <br />a difference.
      </h2>
      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {details.map((d) => <DetailCard key={d.title} d={d} />)}
      </div>
    </div>
  </section>
);

export default Details;
