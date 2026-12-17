import { useLang } from "../i18n/LangContext.jsx";

export default function Price({ v, className = "" }) {
  const { t } = useLang();
  return <span className={`fk-price ${className}`}><b>{v}</b><small>{t.cur}</small></span>;
}
