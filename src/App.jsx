import { useCallback, useRef, useState } from "react";
import { LangProvider, useLang } from "./i18n/LangContext.jsx";
import { useReveal } from "./hooks/useReveal.js";
import { useScrollFx } from "./hooks/useScrollFx.js";
import { IconX } from "./components/Icons.jsx";

import Splash from "./sections/Splash.jsx";
import ScrollProgress from "./sections/ScrollProgress.jsx";
import Nav from "./sections/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import Marquee from "./sections/Marquee.jsx";
import Why from "./sections/Why.jsx";
import ShareBox from "./sections/ShareBox.jsx";
import Matchmaker from "./sections/Matchmaker.jsx";
import Menu from "./sections/Menu.jsx";
import Bites from "./sections/Bites.jsx";
import Branches from "./sections/Branches.jsx";
import FinalCta from "./sections/FinalCta.jsx";
import Footer from "./sections/Footer.jsx";
import StickyOrder from "./sections/StickyOrder.jsx";
import QuickView from "./sections/QuickView.jsx";

function Page() {
  const { t, lang, blocked, swapping } = useLang();
  const root = useRef(null);
  const [quick, setQuick] = useState(null);
  const [notice, setNotice] = useState(true);
  const open = useCallback((item) => setQuick(item), []);
  const close = useCallback(() => setQuick(null), []);

  useReveal(lang);
  useScrollFx(root);

  return (
    <div ref={root} className={`fk ${swapping ? "is-swapping" : ""}`} dir={t.dir} lang={lang}>
      <Splash />
      <ScrollProgress />
      <Nav />
      <main className="fk-main">
        <Hero />
        <Marquee />
        <Why />
        <ShareBox />
        <Matchmaker onOpen={open} />
        <Menu onOpen={open} />
        <Marquee tone="green" reverse />
        <Bites />
        <Branches />
        <FinalCta />
      </main>
      <Footer />
      <StickyOrder />
      <QuickView item={quick} onClose={close} />
      {blocked && notice && (
        <div className="fk-notice" role="status">
          <span>{t.blockedNote}</span>
          <button onClick={() => setNotice(false)} aria-label={t.menu.close}><IconX size={18} /></button>
        </div>
      )}
      <div className="fk-grain" aria-hidden="true" />
    </div>
  );
}

export default function App({ defaultLang = "ar" }) {
  return (
    <LangProvider defaultLang={defaultLang}>
      <Page />
    </LangProvider>
  );
}
