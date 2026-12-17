import { useEffect, useState } from "react";
import Logo from "../components/Logo.jsx";
import { byId } from "../data/menu.js";
import { CDN } from "../lib/images.js";
import { prefersReduced } from "../lib/motion.js";

/* Short logo intro that hides once the first hero photo is ready (max 2.2s). */
export default function Splash() {
  const [state, setState] = useState(() => (prefersReduced() ? "gone" : "on"));
  useEffect(() => {
    if (state !== "on") return;
    const t0 = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = Math.max(0, 900 - (performance.now() - t0));
      setTimeout(() => { setState("off"); setTimeout(() => setState("gone"), 700); }, wait);
    };
    const img = new Image();
    img.onload = finish;
    img.onerror = finish;
    img.src = CDN(byId("cheesy-maria").img, 900);
    const cap = setTimeout(finish, 2200);
    return () => clearTimeout(cap);
  }, [state]);
  if (state === "gone") return null;
  return (
    <div className={`fk-splash ${state === "off" ? "is-off" : ""}`} aria-hidden="true">
      <div className="fk-splash__logo"><Logo /><span className="fk-splash__ring" /></div>
      <span className="fk-splash__word">كرم الشام</span>
    </div>
  );
}
