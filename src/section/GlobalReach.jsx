import React, { useEffect, useRef, useState } from "react";
import { containers2 } from "../assets";
import { highlights, pillars } from "../constants/site";
import { ArrowButton, Eyebrow } from "../components/ui";

/** Counts up from 0 to `value` the first time it scrolls into view. */
const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <strong ref={ref} className="block text-[40px] font-semibold leading-none tracking-[-0.04em] text-lime">{n.toLocaleString()}{suffix}</strong>;
};

const GlobalReach = () => (
  <>
    <section className="grid bg-forest text-white md:grid-cols-2">
      <div className="min-h-[360px] bg-cover bg-center md:min-h-[600px]" style={{ backgroundImage: `url(${containers2})` }} role="img" aria-label="Container ship loaded with cargo" />
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12 md:py-24 lg:px-[72px]">
        <Eyebrow light>02 / Global reach</Eyebrow>
        <h2 className="reveal h-display">
          The world moves.
          <br />
          <em className="text-lime">Move with it.</em>
        </h2>
        <p className="reveal my-6 max-w-md text-white/65">
          Based in Yiwu — the world's largest wholesale market — we give you one-stop access to factory prices,
          flexible order sizes and fast delivery.
        </p>
        <div className="reveal mb-8 flex flex-wrap gap-8">
          {highlights.map((h) => (
            <div key={h.label}>
              <Counter value={h.value} suffix={h.suffix} />
              <span className="text-xs text-white/60">{h.label}</span>
            </div>
          ))}
        </div>
        <ArrowButton to="/contact" className="self-start">Start your shipment</ArrowButton>
      </div>
    </section>

    <section className="border-t border-white/10 bg-forest-2 text-white">
      <div className="container-x grid md:grid-cols-3">
        {pillars.map((p, i) => (
          <div key={p.title} className={`reveal border-white/10 py-10 md:px-8 md:py-12 ${i ? "border-t md:border-l md:border-t-0" : "md:pl-0"}`}>
            <Eyebrow light>{p.tag}</Eyebrow>
            <h3 className="mb-2 text-xl font-medium tracking-[-0.02em]">{p.title}</h3>
            <p className="text-sm text-white/60">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default GlobalReach;
