import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { contact, navLinks, socialLinks } from "../constants/site";

const socialIcon = { facebook: FaFacebookF, instagram: FaInstagram };

const Footer = () => (
  <footer className="bg-ink pb-6 pt-20 text-white">
    <div className="container-x grid gap-10 md:grid-cols-[2fr_1fr_1.2fr]">
      <div>
        <Link to="/" className="block text-[clamp(72px,12vw,140px)] font-bold leading-[0.9] tracking-[-0.04em] text-lime">
          OUMU
        </Link>
        <p className="mt-4 max-w-sm text-sm text-white/60">
          Oumu International Trading Co., Ltd connects businesses with Chinese manufacturers and
          bridges global markets with clarity and care.
        </p>
        <div className="mt-6 flex gap-3">
          {socialLinks.map((s) => {
            const I = socialIcon[s.id];
            return (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-lime hover:bg-lime hover:text-forest"
              >
                <I />
              </a>
            );
          })}
        </div>
      </div>

      <div>
        <p className="eyebrow eyebrow-light">Navigate</p>
        <ul className="grid gap-2 text-sm text-white/80">
          {navLinks.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="transition hover:text-lime">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="eyebrow eyebrow-light">Reach us</p>
        <ul className="grid gap-2 text-sm text-white/80">
          {contact.phones.map((p) => (
            <li key={p.tel}>
              <a href={`tel:${p.tel}`} className="transition hover:text-lime">
                <span aria-hidden="true">{p.flag}</span> {p.display}
              </a>
            </li>
          ))}
          <li><a href={`mailto:${contact.email}`} className="transition hover:text-lime">{contact.email}</a></li>
          <li>{contact.location}</li>
          <li>{contact.hours}</li>
        </ul>
      </div>
    </div>

    <div className="container-x mt-16 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-xs text-white/50">
      <span>© {new Date().getFullYear()} Oumu International Trading Co., Ltd. All rights reserved.</span>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="transition hover:text-lime">
        Back to top ↑
      </button>
    </div>
  </footer>
);

export default Footer;
