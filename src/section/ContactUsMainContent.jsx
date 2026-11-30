import React from "react";
import { qr1, qr2 } from "../assets";
import { corePrinciples } from "../constants";
import { contact } from "../constants/site";
import { ArrowButton, Eyebrow } from "../components/ui";

const yiwuPoints = [
  "One-stop shopping across 1,901 categories at factory prices",
  "Small quantity orders with mixed-container options",
  "Fast delivery — most products shipped within 1 week",
  "Professional quality control & payment protection",
  "Certification documentation support",
];

const ContactUsMainContent = () => (
  <section className="section-y bg-cream">
    <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <Eyebrow>01 / Why Yiwu &amp; OUMU</Eyebrow>
        <h2 className="reveal h-display mb-8">
          The world's largest <em>wholesale market.</em>
        </h2>
        <p className="reveal mb-6 max-w-2xl text-[17px] text-[#3e443b]">
          Yiwu International Trade Market, with over 65,000 stores, offers:
        </p>
        <ul className="reveal mb-10 border-t border-ink/10">
          {yiwuPoints.map((p, i) => (
            <li key={p} className="grid grid-cols-[40px_1fr] gap-3 border-b border-ink/10 py-3.5">
              <span className="text-xs text-moss">0{i + 1}</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <p className="mb-4 text-[17px] text-[#3e443b]">
          Oumu International Trading Co., Ltd (established 2024) operates on six core principles:
        </p>
        <ul className="mb-6 flex flex-wrap gap-2">
          {corePrinciples.map((c) => (
            <li key={c.title} className="chip border-ink/10 bg-paper px-4 py-2 text-sm capitalize">{c.title.toLowerCase()}</li>
          ))}
        </ul>
        <p className="max-w-2xl text-[17px] text-[#3e443b]">
          We focus on process excellence rather than pushing orders, believing that perfect solutions naturally lead to
          successful transactions.
        </p>
        <ArrowButton to="/#contact" variant="dark" className="mt-8">Send us an enquiry</ArrowButton>
      </div>

      <aside className="panel reveal self-start p-6 sm:p-8">
        <Eyebrow className="mb-3">Contact details</Eyebrow>
        <ul className="space-y-2.5 text-[15px]">
          <li>Yiwu International Trade Market, Zhejiang, China</li>
          {contact.phones.map((p, i) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} className="hover:underline"><span aria-hidden="true">{p.flag}</span> {p.display}</a>
              {i === 0 && <span className="ml-2 rounded-full bg-lime px-2 py-0.5 text-[11px] font-semibold text-forest">24/7</span>}
            </li>
          ))}
          <li><a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a></li>
        </ul>
        <div className="mt-8 border-t border-ink/10 pt-6">
          <h3 className="mb-4 text-lg font-display font-extrabold tracking-[-0.04em]">Scan to connect</h3>
          <div className="grid grid-cols-2 gap-4">
            {[[qr2, "WhatsApp Business"], [qr1, "WeChat Official"]].map(([src, label]) => (
              <figure key={label} className="text-center">
                <img src={src} alt={`${label} QR code`} className="mx-auto aspect-square w-full max-w-[180px] rounded-xl border border-ink/10 bg-white object-contain p-2" />
                <figcaption className="mt-2 text-sm text-moss">{label}</figcaption>
              </figure>
            ))}
          </div>
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6 w-full justify-center">
            Open WhatsApp chat
          </a>
        </div>
      </aside>
    </div>
  </section>
);

export default ContactUsMainContent;
