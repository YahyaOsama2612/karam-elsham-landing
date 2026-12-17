import { useEffect, useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import Logo from "../components/Logo.jsx";
import OrderButton from "../components/OrderButton.jsx";

export default function Nav() {
  const { t, lang, setLang } = useLang();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [["#box", t.nav.box], ["#match", t.nav.match], ["#menu", t.nav.menu], ["#branches", t.nav.branches]];
  return (
    <header className={`fk-nav ${solid || open ? "is-solid" : ""} ${open ? "is-open" : ""}`}>
      <a href="#top" className="fk-nav__brand" aria-label={t.brand}>
        <Logo />
        <span>{t.brand}</span>
      </a>
      <nav className="fk-nav__links" aria-label="Sections">
        {links.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
      </nav>
      <button className="fk-lang" onClick={() => setLang(lang === "ar" ? "en" : "ar")} aria-label={t.switchLabel}>
        <span className="fk-lang__ind" aria-hidden="true" />
        <span className={lang === "ar" ? "is-on" : ""}>ع</span>
        <span className={lang === "en" ? "is-on" : ""}>EN</span>
      </button>
      <OrderButton size="sm" className="fk-nav__cta" />
      <button className="fk-nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span /><span /><span />
      </button>
    </header>
  );
}
