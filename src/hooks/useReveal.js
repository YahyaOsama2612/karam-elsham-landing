import { useEffect } from "react";
import { prefersReduced } from "../lib/motion.js";

/* Adds .is-in to every [data-reveal] element when it scrolls into view. */
export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll(".fk [data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window) || prefersReduced()) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [dep]);
}
