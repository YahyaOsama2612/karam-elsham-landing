import { useLang } from "../i18n/LangContext.jsx";
import { byId } from "../data/menu.js";
import { tilt, untilt } from "../lib/motion.js";
import Photo from "../components/Photo.jsx";
import Price from "../components/Price.jsx";
import OrderButton from "../components/OrderButton.jsx";
import RevealTitle from "../components/RevealTitle.jsx";

export default function Bites() {
  const { t, L } = useLang();
  const bites = byId("qonbolet-el-karam");
  return (
    <section className="fk-bites" id="bites">
      <div className="fk-pattern fk-pattern--warm" aria-hidden="true" />
      <div className="fk-bites__inner">
        <div className="fk-bites__copy" data-reveal>
          <p className="fk-kicker fk-kicker--dark">{t.bites.kicker}</p>
          <RevealTitle text={L(bites.name)} className="fk-h2 fk-h2--extrude" />
          <p className="fk-body fk-body--dark">{t.bites.body}</p>
          <div className="fk-bites__buy"><Price v={bites.price} className="fk-price--xl fk-price--green" /><OrderButton>{t.bites.cta}</OrderButton></div>
          <div className="fk-bites__more">
            {["cheddar-fries", "french-fries-pack", "spicy-garlic-sauce"].map((id) => {
              const s = byId(id);
              return (
                <div key={id} className="fk-mini">
                  <Photo file={s.img} alt={L(s.name)} w={160} />
                  <div><b>{L(s.name)}</b><span>{s.price} {t.cur}</span></div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="fk-bites__visual" data-reveal data-parallax="0.08">
          <div className="fk-bites__disc" aria-hidden="true" />
          <div className="fk-bites__frame" onPointerMove={tilt} onPointerLeave={untilt}>
            <Photo file={bites.img} alt={L(bites.name)} w={800} sizes="(max-width: 1024px) 80vw, 480px" />
            <span className="fk-plate__gloss" />
          </div>
          <span className="fk-bites__badge">{t.bites.badge}</span>
        </div>
      </div>
    </section>
  );
}
