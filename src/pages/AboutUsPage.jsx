import React from "react";
import { about, qr1, qr2 } from "../assets";
import { contact } from "../constants/site";
import { Contact, Footer, Principles, WhyChooseUs } from "../section";
import PageHeader from "../components/PageHeader";
import { ArrowButton, Eyebrow } from "../components/ui";

const AboutUs = () => (
  <main>
    <PageHeader
      eyebrow="About us"
      title="Bridging"
      accent="global markets."
      image={about}
      subtitle={
        <>
          Oumu International Trading Co., Ltd
          <br />
          义乌市欧暮国际贸易有限公司
        </>
      }
    />

    <section className="section-y bg-cream">
      <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Eyebrow>01 / Company overview</Eyebrow>
          <h2 className="reveal h-display mb-8">
            Empowering your business through <em>global trade.</em>
          </h2>
          <div className="reveal max-w-2xl space-y-4 text-[17px] text-[#3e443b]">
            <p>
              Oumu International Trading Co., Ltd is an international trading company with offices in Yiwu, founded in
              2024. We aim to find high-quality factories across China to provide our customers with cost-effective
              products and services. Our six key principles drive our mission and values.
            </p>
            <p>
              Yiwu is a major manufacturing center in China and home to high-tech companies. With over 65,000
              wholesale stores, it offers a one-stop shopping experience with factory prices and fast delivery.
            </p>
          </div>
          <ArrowButton to="/contact" variant="dark" className="mt-8">Reach out to us</ArrowButton>
        </div>

        <aside className="panel reveal self-start p-6 sm:p-8">
          <Eyebrow className="mb-3">Contact information</Eyebrow>
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="field-label">Address</dt>
              <dd>{contact.address}</dd>
              <dd className="mt-1 text-moss">{contact.addressCn}</dd>
            </div>
            <div>
              <dt className="field-label">Tel</dt>
              {contact.phones.map((p) => (
                <dd key={p.tel}><a href={`tel:${p.tel}`} className="hover:underline"><span aria-hidden="true">{p.flag}</span> {p.display}</a></dd>
              ))}
            </div>
            <div>
              <dt className="field-label">Email</dt>
              <dd><a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a></dd>
            </div>
          </dl>
          <div className="mt-6 flex gap-4 border-t border-ink/10 pt-6">
            {[[qr2, "WhatsApp Business"], [qr1, "WeChat Official"]].map(([src, label]) => (
              <figure key={label} className="text-center">
                <img src={src} alt={`${label} QR code`} className="h-24 w-24 rounded-lg border border-ink/10 bg-white object-contain p-1" />
                <figcaption className="mt-1.5 text-[11px] text-moss">{label}</figcaption>
              </figure>
            ))}
          </div>
        </aside>
      </div>
    </section>

    <WhyChooseUs />
    <Principles />
    <Contact number="04" />
    <Footer />
  </main>
);

export default AboutUs;
