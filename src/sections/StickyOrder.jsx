import { useEffect, useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { HOTLINE, ORDER_URL } from "../data/site.js";
import { IconBag, IconPhone, IconPin } from "../components/Icons.jsx";

/* Desktop: floating pill. Phones: app-style bottom bar. */
export default function StickyOrder() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.7);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className={`fk-float ${show ? "is-on" : ""}`}>
        <IconBag size={22} /><span>{t.order}</span>
      </a>
      <nav className={`fk-bar ${show ? "is-on" : ""}`} aria-label="Quick actions">
        <a href={`tel:${HOTLINE.tel}`}><IconPhone size={22} /><span>{t.bar.call}</span></a>
        <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className="fk-bar__order"><IconBag size={24} /><span>{t.bar.order}</span></a>
        <a href="#branches"><IconPin size={22} /><span>{t.bar.branches}</span></a>
      </nav>
    </>
  );
}
