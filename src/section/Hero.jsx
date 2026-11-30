import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { shipyard1 } from "../assets";
import { ArrowButton } from "../components/ui";

const chips = ["Verified factories", "Quality control", "Mixed containers", "Customs & shipping"];

const Hero = () => {
  const bg = useRef(null);

  // Gentle parallax on the background image.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bg.current && y < window.innerHeight) bg.current.style.transform = `scale(1.08) translateY(${y * 0.18}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest text-white">
      <div ref={bg} className="absolute inset-0 -top-[5%] scale-[1.08] bg-cover bg-center will-change-transform" style={{ backgroundImage: `url(${shipyard1})` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/90" />

      <div className="container-x relative pb-12 pt-36">
        <h1 className="reveal mb-8 text-[clamp(56px,10vw,148px)] font-semibold leading-[0.9] tracking-[-0.055em]">
          Trade without
          <br />
          <em className="text-[1.04em] text-lime">the distance.</em>
        </h1>
        <p className="reveal mb-3 max-w-lg text-[clamp(20px,2.2vw,28px)] leading-tight tracking-[-0.02em]">
          China sourcing &amp; shipping — from factory to your door.
        </p>
        <p className="reveal mb-8 max-w-md text-[15px] text-white/70">
          OUMU connects businesses with trusted Chinese manufacturers and handles everything from sourcing to
          delivery — so you get quality products at competitive prices.
        </p>
        <div className="reveal flex flex-wrap items-center gap-4">
          <ArrowButton to="/contact">Get a quote</ArrowButton>
          <ul className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c} className="chip border-white/20 bg-white/5 backdrop-blur">✓ {c}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x relative flex flex-wrap justify-between gap-4 border-t border-white/10 pb-6 pt-5 text-[11px] uppercase tracking-[0.14em] text-white/60">
        <span>Sourcing · Inspection · Shipping · Yiwu, China</span>
        <Link to="/#services" className="transition hover:text-lime">Scroll to explore ↓</Link>
      </div>
    </section>
  );
};

export default Hero;
