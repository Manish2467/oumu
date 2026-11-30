import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Router-level side effects:
 *  - scroll to top (or to #hash) on navigation
 *  - reveal `.reveal` elements as they scroll into view
 */
const RouteEffects = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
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
