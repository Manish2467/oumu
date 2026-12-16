import React from "react";
import { Link } from "react-router-dom";
import { contact, navLinks, socialLinks } from "../constants/site";
import { PhoneLink } from "../components/Flag";

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="wordmark" aria-label="OUMU home">
            OU<b>MU</b>
          </Link>
          <p>OUMU connects businesses with Chinese manufacturers, handles import-export trade, and organizes business travel from Nepal to China.</p>
        </div>
        <div>
          <h3>Navigate</h3>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to}>{l.label}</Link>
            ))}
          </nav>
        </div>
        <div>
          <h3>Reach us</h3>
          <div className="footer-contact">
            {contact.phones.map((p) => (
              <PhoneLink key={p.tel} phone={p} />
            ))}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span>{contact.location}</span>
            <span>{contact.hours}</span>
            {socialLinks.map((s) => (
              <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} OUMU. All rights reserved.</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          Connecting businesses across borders ↑
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
