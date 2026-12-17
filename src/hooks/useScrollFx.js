import { useEffect } from "react";
import { prefersReduced } from "../lib/motion.js";

/* One passive scroll loop for the whole page:
   - --py on [data-parallax] elements (soft parallax, uses the CSS `translate` property)
   - --vel on the root (scroll speed, used to speed up and skew the marquees)
   - playbackRate of the marquee animations follows the scroll speed */
export function useScrollFx(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReduced()) return;
    let lastY = window.scrollY;
    let vel = 0;
    let raf;
    let running = false;

    const frame = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      vel += (dy - vel) * 0.18;
      if (Math.abs(vel) < 0.05) vel = 0;

      const vh = window.innerHeight;
      root.querySelectorAll("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const f = parseFloat(el.dataset.parallax) || 0.1;
        const center = r.top + r.height / 2 - vh / 2;
        el.style.setProperty("--py", `${(-center * f).toFixed(1)}px`);
      });

      const v = Math.max(-40, Math.min(40, vel));
      root.style.setProperty("--vel", v.toFixed(2));
      const rate = 1 + Math.min(Math.abs(v) / 6, 5);
      root.querySelectorAll(".fk-marquee__track").forEach((t) => {
        t.getAnimations?.().forEach((a) => { a.playbackRate = rate; });
      });

      if (vel !== 0) raf = requestAnimationFrame(frame);
      else running = false;
    };
    const onScroll = () => {
      if (!running) { running = true; raf = requestAnimationFrame(frame); }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [rootRef]);
}
