import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Router-level side effects:
 *  - scroll to top (or to #hash) on navigation
 *  - reveal `.reveal` elements as they scroll into view
 */
// Browser-tab / search-result title for each page.
const TITLES = {
  "/": "OUMU — China Sourcing, Shipping & Business Travel",
  "/about": "About OUMU — China Sourcing & Trade Partner",
  "/services": "Services — OUMU",
  "/products": "Products — OUMU",
  "/business-travel": "China Business Tours from Nepal — OUMU",
  "/contact": "Contact OUMU",
};

const RouteEffects = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || TITLES["/"];
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        // Enquiry links (#contact) bring the form itself to the middle of the screen
        // and briefly highlight it; other anchors scroll to the section's top.
        const form = hash === "#contact" ? el.querySelector(".form-shell") : null;
        requestAnimationFrame(() => {
          if (!form) {
            el.scrollIntoView({ behavior: "smooth" });
            return;
          }
          const r = form.getBoundingClientRect();
          const fits = r.height < window.innerHeight - 48;
          const top = window.scrollY + r.top - (fits ? (window.innerHeight - r.height) / 2 : 24);
          window.scrollTo({ top, behavior: "smooth" });
          form.classList.remove("form-spotlight");
          void form.offsetWidth; // restart the highlight animation on repeat clicks
          form.classList.add("form-spotlight");
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    // `key` changes on every navigation, so repeat clicks to the same #hash still scroll.
  }, [pathname, hash, key]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    const scan = () =>
      document.querySelectorAll(".reveal:not([data-reveal])").forEach((el, i) => {
        el.dataset.reveal = "";
        el.style.transitionDelay = `${(i % 4) * 70}ms`;
        io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
};

export default RouteEffects;
