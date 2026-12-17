import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { CDN, RAW } from "../lib/images.js";

/* Resized photo with a 3-step fallback: CDN → original → branded tile. */
export default function Photo({ file, alt = "", w = 600, sizes, className = "", eager, onLoad }) {
  const [stage, setStage] = useState(file ? 0 : 2); // 0 = cdn, 1 = original, 2 = tile
  const { t, blocked } = useLang();
  const ref = useRef(null);

  useEffect(() => { setStage(file ? 0 : 2); }, [file]);

  // Some sandboxes block images without firing "error": check once the request settles.
  useEffect(() => {
    if (stage === 2) return;
    let n = 0;
    const id = setInterval(() => {
      const im = ref.current;
      n += 1;
      if (!im || n > 24) { clearInterval(id); return; }
      const r = im.getBoundingClientRect();
      const near = r.top < window.innerHeight * 2 && r.bottom > -window.innerHeight;
      if (near && im.complete) {
        clearInterval(id);
        if (im.naturalWidth === 0) setStage((s) => s + 1);
      }
    }, 800);
    return () => clearInterval(id);
  }, [stage]);

  if (stage === 2 || blocked) {
    return (
      <div className={`fk-ph ${className}`} role="img" aria-label={alt}>
        <span className="fk-ph__logo">{t.brand}</span>
        <span className="fk-ph__name">{alt}</span>
        {!file && <span className="fk-ph__soon">{t.menu.noPhoto}</span>}
      </div>
    );
  }
  const srcSet = [Math.round(w / 2), w, Math.round(w * 1.6)].map((x) => `${CDN(file, x)} ${x}w`).join(", ");
  return (
    <img
      ref={ref}
      src={stage === 0 ? CDN(file, w) : RAW(file)}
      srcSet={stage === 0 ? srcSet : undefined}
      sizes={stage === 0 ? sizes || `${w}px` : undefined}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchpriority={eager ? "high" : undefined}
      decoding="async"
      draggable="false"
      onLoad={onLoad}
      onError={() => setStage((s) => s + 1)}
    />
  );
}
