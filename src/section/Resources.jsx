import React, { useEffect, useRef, useState } from "react";
import { contactform, product, shipyard2 } from "../assets";
import { Eyebrow } from "../components/ui";

const photos = [
  { src: contactform, alt: "Warehouse aisles stacked with cartons", caption: "Warehousing & re-packing", speed: 0.06, offset: "" },
  { src: shipyard2, alt: "Aerial view of a container port", caption: "From port to port", speed: -0.04, offset: "md:mt-16" },
  { src: product, alt: "Shipping containers with a cargo plane overhead", caption: "Sea & air freight", speed: 0.08, offset: "md:mt-32" },
];

const Resources = () => {
  const [lightbox, setLightbox] = useState(null);
  const items = useRef([]);

  // Subtle parallax on the staggered photos (desktop only).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf = 0;
    const update = () => {
      const desktop = window.innerWidth >= 768;
      items.current.forEach((el, i) => {
        if (!el) return;
        if (!desktop) { el.style.transform = ""; return; }
        const r = el.getBoundingClientRect();
        const raw = (r.top + r.height / 2 - window.innerHeight / 2) * photos[i].speed;
        el.style.transform = `translateY(${Math.max(-60, Math.min(60, raw))}px)`;
      });
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKey = (e) => e.key === "Escape" && setLightbox(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [lightbox]);

  return (
    <section id="gallery" className="bg-cream pb-[clamp(72px,10vw,140px)]">
      <div className="container-x">
        <Eyebrow>05 / On the ground</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <h2 className="reveal h-display">Trade, in motion.</h2>
          <p className="max-w-xs text-moss">A look at the warehouses, ports and routes behind every OUMU shipment.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:items-start">
          {photos.map((p, i) => (
            <figure key={p.caption} className={`${p.offset}`}>
              <button
                ref={(el) => (items.current[i] = el)}
                onClick={() => setLightbox(p)}
                className="group relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[14px] bg-[#a9aea5] will-change-transform"
                aria-label={`View photo: ${p.caption}`}
              >
                <img src={p.src} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                <figcaption className="absolute inset-x-3 bottom-3 rounded-[10px] bg-ink/55 px-3.5 py-2.5 text-left text-xs text-white backdrop-blur">
                  {p.caption}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="fade-in fixed inset-0 z-[100] grid place-items-center bg-ink/90 p-6" onClick={() => setLightbox(null)} role="dialog" aria-modal="true" aria-label={lightbox.caption}>
          <button className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-lime text-2xl text-forest" aria-label="Close">×</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.alt} className="max-h-[80vh] rounded-[14px]" />
            <figcaption className="mt-4 text-center text-white">{lightbox.caption}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
};

export default Resources;
