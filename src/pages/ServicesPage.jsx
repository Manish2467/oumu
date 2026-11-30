import React from "react";
import { Link } from "react-router-dom";
import { services } from "../constants";
import { service } from "../assets";
import { CarouselSlider, Contact, Footer } from "../section";
import PageHeader from "../components/PageHeader";
import { Eyebrow } from "../components/ui";

const ServicesPage = () => (
  <main>
    <PageHeader
      eyebrow="Our services"
      title="Everything between"
      accent="factory and door."
      image={service}
      subtitle="Explore the range of services we offer to streamline your business operations and ensure success in international trade."
    />

    <section className="bg-forest pb-16">
      <div className="wrap">
        <CarouselSlider />
      </div>
    </section>

    <section className="section-y bg-cream">
      <div className="wrap">
        <Eyebrow>01 / What we do</Eyebrow>
        <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <h2 className="reveal h-display">Nine ways we<br /><em>move you forward.</em></h2>
          <p className="max-w-xs text-moss">Pick one service or let us handle the whole journey. Click any card to start an inquiry.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link
              key={s.id}
              to={`/contact?service=${encodeURIComponent(s.title)}`}
              className="panel reveal group flex min-h-[260px] flex-col justify-between p-6 transition duration-500 ease-out hover:-translate-y-1.5 hover:bg-forest hover:text-white"
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] uppercase tracking-[0.14em] text-moss group-hover:text-white/60">0{i + 1}</span>
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-ink/10 text-forest transition group-hover:border-lime group-hover:bg-lime [&_svg]:h-5 [&_svg]:w-5">
                  {s.icon}
                </span>
              </div>
              <div>
                <h3 className="mb-2 text-2xl font-display font-extrabold tracking-[-0.05em]">{s.title}</h3>
                <p className="text-sm text-moss group-hover:text-white/65">{s.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-forest group-hover:text-lime">Enquire →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <Contact number="02" />
    <Footer />
  </main>
);

export default ServicesPage;
