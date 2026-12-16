import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { navLinks } from "../constants/site";
import { useEnquiryLink } from "../utils/enquiry";

/** Hero-overlaid header (absolute, transparent) from the OUMU design. */
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const enquiry = useEnquiryLink();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header id="top" className="site-header">
      <div className="wrap header-inner">
        <Link className="wordmark" to="/" aria-label="OUMU home">
          OU<b>MU</b>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <Link className="header-cta" to={enquiry()}>
          Start a conversation ↗
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="mobile-nav" className={`mobile-nav ${open ? "open" : ""}`} aria-label="Mobile navigation">
        {navLinks.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
