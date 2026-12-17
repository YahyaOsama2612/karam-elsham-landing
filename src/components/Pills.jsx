import { useLayoutEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";

/* Segmented buttons with a sliding highlight that glides to the active one.
   variant: "light" (on cream) | "dark" (on green) */
export default function Pills({ items, value, onChange, variant = "dark", label, disabled, role = "tablist", className = "" }) {
  const { lang } = useLang();
  const wrap = useRef(null);
  const [ind, setInd] = useState(null);

  useLayoutEffect(() => {
    const box = wrap.current;
    if (!box) return;
    const place = () => {
      const btn = box.querySelector(`[data-id="${value}"]`);
      if (!btn) return;
      setInd({ x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight });
      // keep the active pill visible when the row scrolls sideways (phones)
      if (box.scrollWidth > box.clientWidth) {
        const left = btn.offsetLeft - (box.clientWidth - btn.offsetWidth) / 2;
        box.scrollTo({ left, behavior: "smooth" });
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box);
    document.fonts?.ready?.then(place);
    return () => ro.disconnect();
  }, [value, lang, items.length]);

  const itemRole = role === "radiogroup" ? "radio" : "tab";
  return (
    <div ref={wrap} className={`fk-pills fk-pills--${variant} ${className}`} role={role} aria-label={label}>
      {ind && (
        <span className="fk-pills__ind" aria-hidden="true"
          style={{ width: ind.w, height: ind.h, transform: `translate(${ind.x}px, ${ind.y}px)` }} />
      )}
      {items.map((it) => {
        const on = it.id === value;
        return (
          <button key={it.id} data-id={it.id} role={itemRole} aria-selected={itemRole === "tab" ? on : undefined}
            aria-checked={itemRole === "radio" ? on : undefined} className={on ? "is-on" : ""}
            disabled={disabled} onClick={() => onChange(it.id)}>
            {it.label}
            {it.badge != null && <small>{it.badge}</small>}
          </button>
        );
      })}
    </div>
  );
}
