import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Contact, Footer } from "../section";
import PageHeader from "../components/PageHeader";
import RouteTicket from "../components/RouteTicket";
import { Eyebrow } from "../components/ui";
import { useEnquiryLink } from "../utils/enquiry";
import {
  travelImages,
  travelIntro,
  travelRoutes,
  travelRoutesIntro,
  travelServices,
} from "../constants/travel";

const pad = (n) => String(n).padStart(2, "0");

const BusinessTravelPage = () => {
  const enquiry = useEnquiryLink();
  return (
  <main>
    <PageHeader
      eyebrow={travelIntro.eyebrow}
      title={
        <>
          Explore China.
          <br />
          Connect with suppliers.
        </>
      }
      accent="Grow your business."
      image={travelImages.header}
      subtitle={travelIntro.lead}
    >
      <div className="reveal mt-10 flex flex-wrap items-center gap-4">
        <Link to={enquiry({ type: "travel" })} className="pill-link">
          Plan my China trip{" "}
          <span className="round-arrow">
            <ArrowUpRight />
          </span>
        </Link>
        <a href="#routes" className="micro text-white/80 hover:text-lime">See travel routes ↓</a>
      </div>
    </PageHeader>

    {/* 01 — Services */}
    <section className="section-y bg-cream">
      <div className="wrap">
        <Eyebrow>01 / Our services</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <h2 className="reveal h-display">One partner for<br /><em>the whole trip.</em></h2>
          <p className="max-w-xs text-moss">Book one service or let us organize everything from Kathmandu and back. Click any card to enquire.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {travelServices.map((s, i) => (
            <Link
              key={s.title}
              to={enquiry({ type: "travel", service: s.title })}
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

    {/* 02 — Routes */}
    <section id="routes" className="section-y bg-forest text-white">
      <div className="wrap">
        <Eyebrow light>02 / Our China business travel routes</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_minmax(0,28rem)]">
          <h2 className="reveal h-display text-white">From Kathmandu<br /><em className="text-lime">and back again.</em></h2>
          <p className="text-white/70">{travelRoutesIntro}</p>
        </div>
        <div className="ticket-grid">
          {travelRoutes.map((r, i) => (
            <RouteTicket key={r.title} route={r} index={i} />
          ))}
        </div>
      </div>
    </section>

    <Contact number="03" defaultType="travel" />
    <Footer />
  </main>
  );
};

export default BusinessTravelPage;
