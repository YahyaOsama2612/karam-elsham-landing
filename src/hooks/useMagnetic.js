import { useEffect } from "react";
import { finePointer, prefersReduced } from "../lib/motion.js";

/* Element leans toward the cursor while hovered (desktop only). */
export function useMagnetic(ref, { strength = 0.28, enabled = true } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || !finePointer() || prefersReduced()) return;
    let raf;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--mag", `${x.toFixed(1)}px ${y.toFixed(1)}px`));
    };
    const leave = () => { cancelAnimationFrame(raf); el.style.setProperty("--mag", "0px 0px"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
  }, [ref, strength, enabled]);
}
