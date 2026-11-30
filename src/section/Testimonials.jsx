import React, { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "../constants";
import { Eyebrow } from "../components/ui";

const Testimonials = () => {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const stepWidth = () => {
    const first = track.current?.firstElementChild;
    return first ? first.getBoundingClientRect().width + 16 : 1;
  };

  const measure = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setMaxIndex(Math.max(0, Math.round((t.scrollWidth - t.clientWidth) / stepWidth())));
    setIndex(Math.round(t.scrollLeft / stepWidth()));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (i) => track.current?.scrollTo({ left: i * stepWidth(), behavior: "smooth" });

  return (
    <section id="testimonials" className="section-y bg-cream">
      <div className="container-x">
        <Eyebrow>07 / What clients say</Eyebrow>
        <div className="mb-14 flex flex-wrap items-end justify-between gap-5">
          <h2 className="reveal h-display">A connection worth<br />talking about.</h2>
          {maxIndex > 0 && (
            <div className="flex gap-2">
              <button onClick={() => go(index <= 0 ? maxIndex : index - 1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-lg transition hover:border-lime hover:bg-lime">←</button>
              <button onClick={() => go(index >= maxIndex ? 0 : index + 1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 text-lg transition hover:border-lime hover:bg-lime">→</button>
            </div>
          )}
        </div>

        <div
          ref={track}
          onScroll={measure}
          className="no-scrollbar grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto scroll-smooth md:auto-cols-[calc((100%-16px)/2)] lg:auto-cols-[calc((100%-32px)/3)]"
        >
          {testimonials.map((t) => (
            <blockquote key={t.id} className="panel flex min-h-[300px] snap-start flex-col p-7 transition-colors hover:border-forest">
              <span className="font-serif text-6xl leading-[0.6] text-forest" aria-hidden="true">“</span>
              <p className="mb-auto mt-6 text-lg leading-snug tracking-[-0.01em]">{t.message}</p>
              <footer className="mt-8 flex items-end justify-between border-t border-ink/10 pt-4 text-[13px]">
                <div>
                  <strong className="block font-semibold">{t.name}</strong>
                  <span className="text-moss">{t.position}</span>
                </div>
                <span className="text-forest" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating)}</span>
              </footer>
            </blockquote>
          ))}
        </div>

        {maxIndex > 0 && (
          <div className="mt-6 flex justify-center gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button key={i} onClick={() => go(i)} aria-label={`Go to testimonial ${i + 1}`} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-forest" : "w-2 bg-[#c9ccc4]"}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
