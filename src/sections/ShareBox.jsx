import { useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { MENU } from "../data/menu.js";
import { tilt, untilt } from "../lib/motion.js";
import Photo from "../components/Photo.jsx";
import Price from "../components/Price.jsx";
import Pills from "../components/Pills.jsx";
import OrderButton from "../components/OrderButton.jsx";
import RevealTitle from "../components/RevealTitle.jsx";

const boxes = MENU.find((c) => c.id === "maria").items;

export default function ShareBox() {
  const { t, L } = useLang();
  const [id, setId] = useState(boxes[0].id);
  const cur = boxes.find((b) => b.id === id);
  return (
    <section className="fk-box" id="box">
      <div className="fk-box__inner">
        <div className="fk-box__visual" data-reveal data-parallax="0.06">
          <div className="fk-box__ring" aria-hidden="true" />
          <div className="fk-box__frame" onPointerMove={tilt} onPointerLeave={untilt}>
            {boxes.map((b) => (
              <Photo key={b.id} file={b.img} alt={L(b.name)} w={900} sizes="(max-width: 1024px) 92vw, 600px"
                className={`fk-box__img ${b.id === id ? "is-on" : ""}`} />
            ))}
            <span className="fk-plate__gloss" />
          </div>
          <div className="fk-box__sticker"><b>{t.box.sticker[0]}</b><span>{t.box.sticker[1]}<br />{t.box.sticker[2]}</span></div>
        </div>
        <div className="fk-box__copy" data-reveal>
          <p className="fk-kicker" dir="ltr">{t.box.kicker}</p>
          <RevealTitle text={t.box.title} className="fk-h2" />
          <p className="fk-body">{t.box.body}</p>
          <Pills variant="dark" className="fk-pills--seg" value={id} onChange={setId}
            items={boxes.map((b, k) => ({ id: b.id, label: t.box.seg[k] }))} />
          <div className="fk-box__detail" key={cur.id + L(cur.desc)}>
            <p>{L(cur.desc)}</p>
            <div className="fk-box__buy"><Price v={cur.price} className="fk-price--xl" /><OrderButton>{t.box.cta}</OrderButton></div>
          </div>
        </div>
      </div>
    </section>
  );
}
