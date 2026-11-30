import React, { useEffect, useState } from "react";

const INTERVAL = 5000;

const ProductCarousel = ({ images }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setActive((p) => (p + 1) % images.length), INTERVAL);
    return () => clearTimeout(t);
  }, [active, paused, images.length]);

  const go = (i) => setActive((i + images.length) % images.length);

  return (
    <div
      className="relative overflow-hidden rounded-[14px] bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="relative h-[360px] md:h-[480px] lg:h-[560px]">
        {images.map((img, i) => (
          <img
            key={img}
            src={img}
            alt={`Product ${i + 1} of ${images.length}`}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 m-auto h-full w-full object-contain transition-opacity duration-700 ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <div className="absolute inset-x-4 bottom-4 flex items-center gap-3">
        <span className="rounded-full bg-ink/70 px-3 py-1 text-xs text-white backdrop-blur">
          {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </span>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
          <div key={`${active}-${paused}`} className={`h-full bg-lime ${paused ? "w-0" : "step-progress"}`} style={{ "--dur": `${INTERVAL}ms`, width: paused ? "0%" : undefined }} />
        </div>
      </div>

      {[["Previous", -1, "left-4", "←"], ["Next", 1, "right-4", "→"]].map(([label, d, pos, ch]) => (
        <button
          key={label}
          onClick={() => go(active + d)}
          aria-label={`${label} image`}
          className={`absolute ${pos} top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-lime text-lg text-forest shadow-lg transition hover:scale-105`}
        >
          {ch}
        </button>
      ))}
    </div>
  );
};

export default ProductCarousel;
