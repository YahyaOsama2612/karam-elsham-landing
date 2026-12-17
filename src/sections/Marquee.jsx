import { useLang } from "../i18n/LangContext.jsx";
import { MARQUEE, byId } from "../data/menu.js";
import { IconSpark } from "../components/Icons.jsx";

/* Infinite ticker. It speeds up and leans while the page is scrolled (useScrollFx). */
export default function Marquee({ tone = "orange", reverse }) {
  const { L } = useLang();
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className={`fk-marquee fk-marquee--${tone} ${reverse ? "is-reverse" : ""}`} aria-hidden="true">
      <div className="fk-marquee__track">
        {row.map((id, i) => <span key={i}>{L(byId(id).name)}<IconSpark size={18} /></span>)}
      </div>
    </div>
  );
}
