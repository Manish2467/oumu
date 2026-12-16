import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Contact, Footer } from "../section";
import PageHeader from "../components/PageHeader";
import { Eyebrow } from "../components/ui";
import {
  travelAudience,
  travelEnquiry,
  travelImages,
  travelIntro,
  travelRoutes,
  travelRoutesIntro,
  travelServices,
} from "../constants/travel";

const pad = (n) => String(n).padStart(2, "0");

const BusinessTravelPage = () => (
  <main>
    <PageHeader
      eyebrow={travelIntro.eyebrow}
      title="Explore China."
      accent="Grow your business."
      image={travelImages.header}
      subtitle={travelIntro.lead}
    >
      <div className="reveal mt-10 flex flex-wrap items-center gap-4">
        <Link to={travelEnquiry()} className="pill-link">
          Plan my China trip{" "}
          <span className="round-arrow">
            <ArrowUpRight />
          </span>
        </Link>
        <a href="#routes" className="micro text-white/80 hover:text-lime">See travel routes ↓</a>
      </div>
    </PageHeader>

    {/* 01 — Who it's for */}
    <section className="section-y bg-paper">
      <div className="wrap">
        <Eyebrow>01 / China–Nepal business travel</Eyebrow>
        <div className="grid items-end gap-10 md:grid-cols-[1.2fr_1fr]">
          <h2 className="reveal h-display">
            Connect with suppliers.<br /><em>We handle the journey.</em>
          </h2>
          <div className="reveal">
            <p className="text-lg leading-relaxed text-ink">{travelIntro.body}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Who we travel with">
              {travelAudience.map((a) => (
                <li key={a} className="rounded-full border border-ink/15 px-4 py-2 text-sm text-moss">{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* 02 — Services */}
    <section className="section-y bg-cream">
      <div className="wrap">
        <Eyebrow>02 / Our services</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <h2 className="reveal h-display">One partner for<br /><em>the whole trip.</em></h2>
          <p className="max-w-xs text-moss">Book one service or let us organize everything from Kathmandu and back. Click any card to enquire.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {travelServices.map((s, i) => (
            <Link
              key={s.title}
              to={travelEnquiry(s.title)}
              className="panel reveal group flex min-h-[220px] flex-col justify-between p-6 transition duration-500 ease-out hover:-translate-y-1.5 hover:bg-forest hover:text-white"
            >
              <span className="text-[11px] uppercase tracking-[0.14em] text-moss group-hover:text-white/60">{pad(i + 1)}</span>
              <div>
                <h3 className="mb-2 font-display text-2xl font-extrabold tracking-[-0.05em]">{s.title}</h3>
                <p className="text-sm text-moss group-hover:text-white/65">{s.text}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-forest group-hover:text-lime">Enquire →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* 03 — Routes */}
    <section id="routes" className="section-y bg-forest text-white">
      <div className="wrap">
        <Eyebrow light>03 / Our China business travel routes</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_minmax(0,28rem)]">
          <h2 className="reveal h-display text-white">From Kathmandu<br /><em className="text-lime">and back again.</em></h2>
          <p className="text-white/70">{travelRoutesIntro}</p>
        </div>
        <div className="border-t border-white/15">
          {travelRoutes.map((r, i) => (
            <Link
              key={r.title}
              to={travelEnquiry(r.title)}
              className="reveal group grid grid-cols-[48px_1fr_24px] items-center gap-4 border-b border-white/15 py-7 transition hover:text-lime md:grid-cols-[90px_1fr_1.3fr_24px]"
            >
              <span className="micro text-white/50">Route {pad(i + 1)}</span>
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.05em] md:text-3xl">{r.title}</h3>
              <p className="col-start-2 text-white/70 group-hover:text-lime md:col-start-auto">{r.stops.join(" → ")}</p>
              <ArrowUpRight aria-hidden="true" className="col-start-3 row-start-1 h-5 w-5 md:col-start-auto md:row-start-auto" />
            </Link>
          ))}
        </div>
      </div>
    </section>

    <Contact number="04" />
    <Footer />
  </main>
);

export default BusinessTravelPage;
