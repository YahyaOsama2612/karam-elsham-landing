import { useRef } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { ALL_ITEMS, byId } from "../data/menu.js";
import { AREAS, HOTLINE, IG_FOLLOWERS_K, LINKS, ORDER_URL } from "../data/site.js";
import { useInView } from "../hooks/useInView.js";
import { useCountUp } from "../hooks/useCountUp.js";
import { tilt, untilt } from "../lib/motion.js";
import Photo from "../components/Photo.jsx";
import RevealTitle from "../components/RevealTitle.jsx";
import { IconBag, IconFlame, IconIg, IconPhone, IconPin } from "../components/Icons.jsx";

/* "Why Karam El Sham?" bento grid with live counters. */
export default function Why() {
  const { t, L, lang } = useLang();
  const ref = useRef(null);
  const seen = useInView(ref);
  const fans = useCountUp(IG_FOLLOWERS_K, { duration: 1800, start: seen });
  const items = useCountUp(ALL_ITEMS.length, { duration: 1500, start: seen });
  const someAreas = AREAS.slice(0, 6).map((a) => L(a)).join(lang === "ar" ? "، " : ", ");
  return (
    <section className="fk-why" id="why" ref={ref}>
      <RevealTitle text={t.why.title} className="fk-h2 fk-h2--dark" />
      <div className="fk-bento">
        <article className="fk-tile fk-tile--photo" data-reveal onPointerMove={tilt} onPointerLeave={untilt}>
          <Photo file={byId("double-arabic-chicken-shawarma-meal").img} w={900} sizes="(max-width: 760px) 100vw, 50vw" />
          <div className="fk-tile__over">
            <span className="fk-tile__icon"><IconFlame size={24} /></span>
            <h3>{t.why.fresh}</h3>
            <p>{t.why.freshSub}</p>
          </div>
        </article>
        <article className="fk-tile fk-tile--orange" data-reveal style={{ "--d": ".08s" }}>
          <b className="fk-tile__num" dir="ltr">{fans}K+</b>
          <p>{t.why.fans}</p>
          <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="fk-tile__link" aria-label="Instagram"><IconIg size={20} /></a>
        </article>
        <a className="fk-tile fk-tile--honey" href={`tel:${HOTLINE.tel}`} data-reveal style={{ "--d": ".16s" }}>
          <b className="fk-tile__num"><IconPhone size={34} /> <span dir="ltr">{HOTLINE.label}</span></b>
          <p>{t.why.rating}</p>
        </a>
        <article className="fk-tile fk-tile--mosaic" data-reveal style={{ "--d": ".18s" }}>
          <div className="fk-mosaic" aria-hidden="true">
            {["cheesy-maria", "mix-shawarma-fattah", "meat-shawarma-sandwich", "cheddar-fries"].map((id) => <Photo key={id} file={byId(id).img} w={240} />)}
          </div>
          <b className="fk-tile__num" dir="ltr">{items}</b>
          <p>{t.why.items}</p>
        </article>
        <a className="fk-tile fk-tile--green" href={ORDER_URL} target="_blank" rel="noopener noreferrer" data-reveal style={{ "--d": ".22s" }}>
          <span className="fk-tile__icon"><IconBag size={26} /></span>
          <h3>{t.why.delivery}</h3>
          <p>{t.why.deliverySub}</p>
        </a>
        <article className="fk-tile fk-tile--cream" data-reveal style={{ "--d": ".28s" }}>
          <span className="fk-tile__icon fk-tile__icon--or"><IconPin size={26} /></span>
          <h3>{t.why.where}</h3>
          <p>{someAreas}{lang === "ar" ? " وغيرها" : " and more"}</p>
        </article>
      </div>
    </section>
  );
}
