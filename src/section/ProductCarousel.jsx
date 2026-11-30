import React, { useEffect, useRef, useState } from "react";

const INTERVAL = 5000;

/**
 * Product photo carousel with captions and a thumbnail strip.
 * `items`: [{ src, name, category, fit: "cover" | "contain" }] — "contain" shows the whole photo over a blurred fill.
 */
const ProductCarousel = ({ items }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const thumbs = useRef([]);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setActive((p) => (p + 1) % items.length), INTERVAL);
    return () => clearTimeout(t);
  }, [active, paused, items.length]);

  // Keep the active thumbnail visible inside the strip (without scrolling the page).
  useEffect(() => {
    const el = thumbs.current[active];
    const strip = el?.parentElement;
    if (el && strip) strip.scrollTo({ left: el.offsetLeft - (strip.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const go = (i) => setActive((i + items.length) % items.length);
  const current = items[active];

  return (
    <div className="min-w-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel" aria-label="Our products">
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-ink">
        {items.map((it, i) => (
          <div
            key={it.src}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
            style={{ background: it.bg || "#1b211f" }}
            aria-hidden={i !== active}
          >
            {it.fit === "contain" && (
              // Blurred copy of the photo fills the frame so tall shots don't show hard edges.
              <img src={it.src} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-95" />
            )}
            <img
              src={it.src}
              alt={it.name}
              loading={i === 0 ? "eager" : "lazy"}
              className={`relative h-full w-full ${it.fit === "contain" ? "object-contain" : "object-cover"}`}
            />
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/40 to-transparent px-5 pb-4 pt-16 text-white">
          <span className="micro block text-lime">{current.category}</span>
          <p className="mt-1 font-display text-2xl font-extrabold tracking-[-0.04em]">{current.name}</p>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-xs tabular-nums text-white/80">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/25">
              <div key={`${active}-${paused}`} className={`h-full bg-lime ${paused ? "w-0" : "step-progress"}`} style={{ "--dur": `${INTERVAL}ms` }} />
            </div>
          </div>
        </div>

        {[["Previous", -1, "left-4", "←"], ["Next", 1, "right-4", "→"]].map(([label, d, pos, ch]) => (
          <button
            key={label}
            onClick={() => go(active + d)}
            aria-label={`${label} product`}
            className={`absolute ${pos} top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-lime text-lg text-ink shadow-lg transition hover:scale-105`}
          >
            {ch}
          </button>
        ))}
      </div>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
        {items.map((it, i) => (
          <button
            key={it.src}
            ref={(el) => (thumbs.current[i] = el)}
            onClick={() => setActive(i)}
            aria-label={`Show ${it.name}`}
            aria-current={i === active}
            className={`h-16 w-20 flex-none overflow-hidden rounded-sm border-2 transition ${i === active ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"}`}
          >
            <img src={it.src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductCarousel;
