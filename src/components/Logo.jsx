import { useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { LOGO } from "../data/site.js";

export default function Logo({ alt = "" }) {
  const { blocked } = useLang();
  const [bad, setBad] = useState(false);
  if (bad || blocked) {
    return <span className="fk-logo-ph" role="img" aria-label={alt || "Karam El Sham"}>ك</span>;
  }
  return <img src={LOGO} alt={alt} onError={() => setBad(true)} />;
}
