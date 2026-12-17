import { useLang } from "../i18n/LangContext.jsx";
import { LINKS } from "../data/site.js";
import Logo from "../components/Logo.jsx";
import { IconBag, IconIg } from "../components/Icons.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="fk-foot">
      <div className="fk-foot__brand">
        <Logo alt={t.brand} />
        <div><b>{t.brand}</b><span>{t.foot}</span></div>
      </div>
      <div className="fk-foot__social">
        <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><IconIg /></a>
        <a href={LINKS.order} target="_blank" rel="noopener noreferrer" aria-label={t.order}><IconBag /></a>
      </div>
      <p className="fk-foot__copy" dir="ltr">© {new Date().getFullYear()} Karam El Sham</p>
    </footer>
  );
}
