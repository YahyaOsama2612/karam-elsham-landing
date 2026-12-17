import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { COPY } from "./copy.js";
import { prefersReduced } from "../lib/motion.js";

const LangCtx = createContext(null);
export const useLang = () => useContext(LangCtx);

const STORAGE_KEY = "karam-elsham-lang";

function initialLang(fallback) {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch (e) {
    /* storage unavailable */
  }
  return fallback;
}

export function LangProvider({ defaultLang = "ar", children }) {
  const [lang, setLangState] = useState(() => initialLang(defaultLang));
  const [swapping, setSwapping] = useState(false);
  const [blocked, setBlocked] = useState(false);

  // Some previews (sandboxes) block outside images; show branded tiles instead.
  useEffect(() => {
    const onViolation = (e) => {
      const d = `${e.violatedDirective || ""} ${e.effectiveDirective || ""}`;
      if (/img-src|default-src/.test(d) && /wsrv\.nl|keeto\.org/.test(e.blockedURI || "")) setBlocked(true);
    };
    document.addEventListener("securitypolicyviolation", onViolation);
    return () => document.removeEventListener("securitypolicyviolation", onViolation);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l) => {
    setSwapping(true);
    setTimeout(() => {
      setLangState(l);
      try { window.localStorage.setItem(STORAGE_KEY, l); } catch (e) { /* ignore */ }
      setTimeout(() => setSwapping(false), 60);
    }, prefersReduced() ? 0 : 220);
  }, []);

  const t = COPY[lang];
  const other = lang === "ar" ? "en" : "ar";
  const value = useMemo(
    () => ({
      lang, t, setLang, blocked, swapping,
      // L({ar, en}) → text in the current language; L(obj, true) → the other language
      L: (obj, alt) => (obj ? obj[alt ? other : lang] ?? "" : ""),
    }),
    [lang, t, setLang, blocked, swapping, other]
  );
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}
