import React, { useState } from "react";
import { corePrinciples } from "../constants";
import { Eyebrow } from "../components/ui";

const toTitle = (s) => s.charAt(0) + s.slice(1).toLowerCase();

const Principles = ({ number = "03" }) => {
  const [active, setActive] = useState(0);
  const p = corePrinciples[active];

  return (
    <section className="section-y bg-forest text-white">
      <div className="wrap">
        <Eyebrow light>{number} / Guiding our business philosophy</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <h2 className="reveal h-display">
            Our six key <em className="text-lime">principles.</em>
          </h2>
          <p className="max-w-sm text-white/60">
            Simplicity, priority, win-win, efficiency, responsibility and details. We believe quality customers will
            recognise and support our philosophy.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <ul className="border-t border-white/10" role="tablist" aria-label="Principles">
            {corePrinciples.map((c, i) => (
              <li key={c.title} className="border-b border-white/10">
                <button
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className="group grid w-full grid-cols-[48px_1fr_auto] items-center gap-4 py-5 text-left"
                >
                  <span className="text-xs text-white/50">0{i + 1}</span>
                  <span className={`font-display text-[clamp(22px,2.6vw,32px)] font-extrabold tracking-[-0.05em] transition duration-300 ease-out ${i === active ? "translate-x-2 text-lime" : "group-hover:translate-x-2"}`}>
                    {toTitle(c.title)}
                  </span>
                  <span className={`transition ${i === active ? "text-lime" : "text-white/30"}`}>→</span>
                </button>
              </li>
            ))}
          </ul>

          <div key={active} className="fade-up flex min-h-[280px] flex-col justify-between rounded-sm bg-lime p-8 text-forest">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-forest/70">Principle 0{active + 1} of 06</span>
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-forest/20">{p.icon}</span>
            </div>
            <div>
              <h3 className="mb-3 text-4xl font-display font-extrabold tracking-[-0.05em]">{toTitle(p.title)}</h3>
              <p className="max-w-lg text-lg leading-snug">{p.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Principles;
