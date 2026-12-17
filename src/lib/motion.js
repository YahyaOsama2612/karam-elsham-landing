/* Small motion helpers shared by several components. */

export const prefersReduced = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(pointer: fine)").matches;

/* 3D tilt that follows the mouse (cards, frames). */
export function tilt(e) {
  if (e.pointerType && e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
  el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
}
export function untilt(e) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

/* Fly a copy of a photo into the visible "Order now" button, then bump it.
   The link itself still opens normally; this is only a visual flourish. */
export function flyToOrder(fromEl) {
  if (!fromEl || prefersReduced() || typeof document === "undefined") return;
  const visible = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    return r.width > 0 && st.visibility !== "hidden" && st.display !== "none" && Number(st.opacity) > 0.5 &&
      r.bottom > 0 && r.top < window.innerHeight;
  };
  const target = [".fk-bar.is-on .fk-bar__order", ".fk-float.is-on", ".fk-nav__cta"]
    .map((s) => document.querySelector(s)).find(visible);
  if (!target) return;
  const a = fromEl.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const size = Math.min(a.width, a.height, 160);
  const ghost = fromEl.cloneNode(true);
  Object.assign(ghost.style, {
    position: "fixed", left: `${a.left + (a.width - size) / 2}px`, top: `${a.top + (a.height - size) / 2}px`,
    width: `${size}px`, height: `${size}px`, margin: 0, borderRadius: "50%", objectFit: "cover",
    zIndex: 160, pointerEvents: "none", boxShadow: "0 20px 40px -10px rgba(0,0,0,.5)", overflow: "hidden",
  });
  document.body.appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = ghost.animate(
    [
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 120}px) scale(.55) rotate(-12deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.12) rotate(-24deg)`, opacity: 0.6 },
    ],
    { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" }
  );
  anim.onfinish = () => {
    ghost.remove();
    target.classList.remove("fk-bump");
    void target.offsetWidth;
    target.classList.add("fk-bump");
  };
}
