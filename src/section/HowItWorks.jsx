import React, { useCallback, useEffect, useRef, useState } from "react";
import { steps } from "../constants/site";
import { Eyebrow, Icon } from "../components/ui";

const DURATION = 5000;

const HowItWorks = () => {
  const [active, setActive] = useState(3); // "Inspect" highlighted, as in the design
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cycle, setCycle] = useState(0); // bumps to restart the progress animation
  const rail = useRef(null);
  const btns = useRef([]);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const go = useCallback((i) => {
    setActive((i + steps.length) % steps.length);
    setCycle((c) => c + 1);
  }, []);

  // Auto-advance while visible and not hovered.
  useEffect(() => {
    if (paused || !visible || reduce) return undefined;
    const t = setTimeout(() => go(active + 1), DURATION);
    return () => clearTimeout(t);
  }, [active, paused, visible, cycle, go, reduce]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (rail.current) io.observe(rail.current);
    return () => io.disconnect();
  }, []);

  // Keep the active step in view on narrow screens (horizontal rail).
  useEffect(() => {
    const r = rail.current;
    const b = btns.current[active];
    if (r && b && r.scrollWidth > r.clientWidth) {
      r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [active]);

  const s = steps[active];

  return (
    <section id="how" className="section-y bg-forest text-white">
      <div className="container-x">
        <Eyebrow light>03 / From brief to doorstep</Eyebrow>
        <h2 className="reveal h-display">How it <em className="text-lime">works.</em></h2>

        <div
          ref={rail}
          role="tablist"
          aria-label="How it works"
          className={`no-scrollbar mt-14 grid grid-cols-[repeat(5,minmax(150px,1fr))] overflow-x-auto rounded-[14px] border border-white/10 ${paused ? "is-paused" : ""}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => { setPaused(false); setCycle((c) => c + 1); }}
        >
          {steps.map((st, i) => {
            const on = i === active;
            return (
              <button
                key={st.title}
                ref={(el) => (btns.current[i] = el)}
                role="tab"
                aria-selected={on}
                onClick={() => go(i)}
                className={`relative flex min-h-[220px] flex-col justify-between p-6 text-left transition-colors duration-500 ease-out ${
                  i ? "border-l border-white/10" : ""
                } ${on ? "bg-lime text-forest" : "hover:bg-white/5"}`}
              >
                <div>
                  <span className={`text-[11px] tracking-[0.14em] ${on ? "text-forest/70" : "text-white/60"}`}>0{i + 1}</span>
                  <span className={`mt-4 grid h-9 w-9 place-items-center rounded-[10px] border ${on ? "border-forest/25" : "border-white/10"}`}>
                    <Icon name={st.icon} />
                  </span>
                </div>
                <div>
                  <h3 className="mb-1 mt-6 text-xl font-semibold tracking-[-0.02em]">{st.title}</h3>
                  <p className={`text-[13px] ${on ? "text-forest/70" : "text-white/60"}`}>{st.short}</p>
                </div>
                {on && !reduce && (
                  <span key={cycle} className="step-progress absolute bottom-0 left-0 h-[3px] w-0 bg-forest" style={{ "--dur": `${DURATION}ms` }} />
                )}
              </button>
            );
          })}
        </div>

        <div key={active} className="mt-6 grid gap-4 rounded-[14px] border border-white/10 bg-forest-2 p-7 md:grid-cols-2 md:items-center" aria-live="polite">
          <div className="fade-up">
            <p className="eyebrow eyebrow-light mb-2">Step 0{active + 1} of 0{steps.length}</p>
            <h4 className="text-2xl font-medium tracking-[-0.02em]">{s.title} — {s.short.toLowerCase()}.</h4>
          </div>
          <div className="fade-up">
            <p className="max-w-xl text-white/65">{s.text}</p>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {s.tags.map((t) => <li key={t} className="chip border-white/10">{t}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
