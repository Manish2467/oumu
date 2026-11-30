import React, { useEffect, useState } from "react";
import { products } from "../constants";
import CategorySection from "./Category";
import { slug } from "../utils/slug";
import { Eyebrow, Icon } from "../components/ui";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 2000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-lime text-forest shadow-xl transition duration-300 hover:-translate-y-1 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <Icon name="arrowUp" />
    </button>
  );
};

const Product = () => (
  <>
    <ScrollToTop />
    <section className="section-y bg-forest text-white">
      <div className="wrap">
        <Eyebrow light>02 / Trusted international trading</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <h2 className="reveal h-display">Quality products,<br /><em className="text-lime">global reach.</em></h2>
          <p className="max-w-xs text-white/60">Nine sectors, hundreds of product lines. Pick a sector to jump to its catalog.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <a
              key={p.id}
              href={`#${slug(p.title)}`}
              onClick={(e) => { e.preventDefault(); document.getElementById(slug(p.title))?.scrollIntoView({ behavior: "smooth" }); }}
              className="reveal group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-sm border border-white/10 bg-forest-2 p-6"
            >
              <img src={p.specificBg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <span className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-xl bg-lime text-forest [&_svg]:h-5 [&_svg]:w-5">{p.icon}</span>
              <div className="relative">
                <h3 className="mb-1.5 text-2xl font-display font-extrabold tracking-[-0.05em]">{p.title}</h3>
                <p className="text-sm text-white/65">{p.description}</p>
                <span className="mt-3 inline-block text-sm font-semibold text-lime">View catalog ↓</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
    <CategorySection />
  </>
);

export default Product;
