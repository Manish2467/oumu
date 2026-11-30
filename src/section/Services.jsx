import React, { useState } from "react";
import { Link } from "react-router-dom";
import { homeServices } from "../constants/site";
import { Eyebrow } from "../components/ui";

const Services = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="section-y bg-cream">
      <div className="container-x">
        <Eyebrow>01 / Our services</Eyebrow>
        <div className="mb-16 ml-auto grid max-w-[820px] gap-4">
          <h2 className="reveal h-display">
            From first search to
            <br />
            <em>forward motion.</em>
          </h2>
          <p className="reveal text-moss">Everything you need to bring products from China to market — under one roof.</p>
        </div>

        <ul className="border-t border-ink/10">
          {homeServices.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.title} className="border-b border-ink/10">
                <button
                  className="group grid w-full grid-cols-[48px_1fr_40px] items-center gap-4 py-6 text-left md:grid-cols-[64px_1.1fr_1fr_40px]"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="text-xs text-moss">0{i + 1}</span>
                  <span className="text-[clamp(20px,2.4vw,28px)] font-medium tracking-[-0.02em] transition-transform duration-300 ease-out group-hover:translate-x-2">
                    {s.title}
                  </span>
                  <span className="hidden text-sm text-moss md:block">{s.summary}</span>
                  <span
                    className={`grid h-9 w-9 place-items-center justify-self-end rounded-full border text-xl transition duration-300 ease-out ${
                      isOpen ? "rotate-45 border-lime bg-lime" : "border-ink/15"
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                <div className={`collapse-y ${isOpen ? "is-open" : ""}`}>
                  <div className="pl-16 md:pl-20">
                    <p className="mb-4 max-w-2xl text-[#3e443b]">{s.body}</p>
                    <ul className="mb-4 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <li key={t} className="chip border-ink/10 bg-paper">{t}</li>
                      ))}
                    </ul>
                    <Link
                      to={`/contact?service=${encodeURIComponent(s.service)}`}
                      className="mb-7 inline-block text-sm font-semibold underline underline-offset-4 hover:text-moss"
                    >
                      Enquire about {s.title} →
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex justify-end">
          <Link to="/services" className="btn btn-outline">See all 9 services →</Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
