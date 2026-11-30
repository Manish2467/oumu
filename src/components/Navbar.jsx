import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "../constants/site";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and lock page scroll while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const linkCls = ({ isActive }) =>
    `relative text-[13px] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:bg-lime after:transition-transform after:duration-300 ${
      isActive ? "text-white after:scale-x-100" : "text-white/75 hover:text-white after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-forest/90 py-3 backdrop-blur-md" : "py-5"
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <Link to="/" className="relative z-10 text-[22px] font-bold tracking-[-0.04em] text-lime" aria-label="OUMU home">
          OUMU
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-ghost">Start a conversation</Link>
        </nav>

        <button
          className="relative z-10 h-10 w-10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute left-2 right-2 top-[15px] h-0.5 bg-white transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`} />
          <span className={`absolute left-2 right-2 top-[23px] h-0.5 bg-white transition-transform duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 flex h-[100dvh] flex-col items-center justify-center gap-6 bg-forest transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {navLinks.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) => `text-3xl font-medium tracking-tight ${isActive ? "text-lime" : "text-white"}`}
          >
            {l.label}
          </NavLink>
        ))}
        <Link to="/contact" className="btn btn-lime mt-4">Start a conversation</Link>
      </div>
    </header>
  );
};

export default Navbar;
