import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { ALL_ITEMS, byId } from "../data/menu.js";
import { AREAS, IG_FOLLOWERS_K, HOTLINE, ORDER_URL } from "../data/site.js";
import { useCountUp } from "../hooks/useCountUp.js";
import { prefersReduced } from "../lib/motion.js";
import Photo from "../components/Photo.jsx";
import OrderButton from "../components/OrderButton.jsx";
import { IconArrow, IconFlame, IconIg, IconPhone } from "../components/Icons.jsx";

const HERO_SLIDES = ["cheesy-maria", "mix-shawarma-fattah", "qonbolet-el-karam", "double-arabic-mix-shawarma-meal"];
const SLIDE_MS = 4200;

export default function Hero() {
  const { t, L } = useLang();
  const ref = useRef(null);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const fans = useCountUp(IG_FOLLOWERS_K, { duration: 2000 });

  useEffect(() => {
    if (paused || prefersReduced()) return;
    const id = setTimeout(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => clearTimeout(id);
  }, [slide, paused]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches || prefersReduced()) return;
    let raf;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
        el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  const cur = byId(HERO_SLIDES[slide]);
  return (
    <section className="fk-hero" id="top" ref={ref}>
      <div className="fk-aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="fk-hero__grid" aria-hidden="true" />

      <div className="fk-hero__inner">
        <div className="fk-hero__copy">
          <p className="fk-live fk-load" style={{ "--d": "0.9s" }}>
            <span className="fk-live__dot" />{t.hero.live}<span className="fk-live__sep" />{t.hero.chip}
          </p>

          <h1 className="fk-hero__title">
            <span className="fk-hero__row fk-load" style={{ "--d": "1s" }}>
              <span>{t.hero.a}</span>
              <span className="fk-inpill" aria-hidden="true"><Photo file={byId("maria-mix").img} w={260} eager /></span>
              <span>{t.hero.b}</span>
            </span>
            <span className="fk-hero__row fk-load" style={{ "--d": "1.12s" }}>
              <span className="fk-grad">{t.hero.c}</span>
              <span className="fk-inpill fk-inpill--round" aria-hidden="true"><Photo file={byId("cheddar-fries").img} w={180} eager /></span>
            </span>
          </h1>

          <p className="fk-hero__lead fk-load" style={{ "--d": "1.25s" }}>{t.hero.lead}</p>

          <div className="fk-hero__ctas fk-load" style={{ "--d": "1.38s" }}>
            <OrderButton size="lg" arrow />
            <a href="#menu" className="fk-btn fk-btn--glass fk-btn--lg">{t.hero.menu}</a>
          </div>

          <dl className="fk-kpis fk-load" style={{ "--d": "1.5s" }}>
            <div><dt><IconIg size={20} /><span dir="ltr">{fans}K+</span></dt><dd>{t.hero.rating}</dd></div>
            <div><dt><IconPhone size={20} /><a href={`tel:${HOTLINE.tel}`} dir="ltr">{HOTLINE.label}</a></dt><dd>{t.hero.fans}</dd></div>
            <div><dt>{AREAS.length}+</dt><dd>{t.hero.branches}</dd></div>
          </dl>
        </div>

        <div className={`fk-show fk-load ${paused ? "is-paused" : ""}`} style={{ "--d": "1.05s", "--slide-ms": `${SLIDE_MS}ms` }}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="fk-show__frame">
            {HERO_SLIDES.map((id, i) => (
              <div key={id} className={`fk-show__slide ${i === slide ? "is-on" : ""}`} aria-hidden={i !== slide}>
                <Photo file={byId(id).img} alt={L(byId(id).name)} w={900} sizes="(max-width: 1024px) 92vw, 540px" eager={i < 2} />
              </div>
            ))}
            <div className="fk-show__bars">
              {HERO_SLIDES.map((id, i) => (
                <button key={id} onClick={() => setSlide(i)} aria-label={L(byId(id).name)}
                  className={i < slide ? "is-done" : i === slide ? "is-on" : ""}>
                  <span><i key={i === slide ? `on-${slide}` : "off"} /></span>
                </button>
              ))}
            </div>
            <div className="fk-show__card" key={cur.id}>
              <div className="fk-show__name">
                <p>{L(cur.name, true)}</p>
                <h3>{L(cur.name)}</h3>
              </div>
              <div className="fk-show__buy">
                <span className="fk-show__price">{cur.price}<small>{t.cur}</small></span>
                <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className="fk-show__go" aria-label={`${t.order}: ${L(cur.name)}`}>
                  <IconArrow size={22} />
                </a>
              </div>
            </div>
          </div>

          <div className="fk-fchip fk-fchip--fresh" aria-hidden="true">
            <span className="fk-fchip__icon"><IconFlame size={18} /></span>{t.hero.fresh}
          </div>
          <div className="fk-fchip fk-fchip--menu" aria-hidden="true">
            <span className="fk-fchip__stack">
              {["cheddar-fries", "french-fries-pack", "garlic-sauce"].map((id) => <Photo key={id} file={byId(id).img} w={80} eager />)}
            </span>
            {t.hero.items(ALL_ITEMS.length)}
          </div>
        </div>
      </div>
    </section>
  );
}
