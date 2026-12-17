import { useLang } from "../i18n/LangContext.jsx";
import { AREAS, BRANCHES, HOTLINE } from "../data/site.js";
import OrderButton from "../components/OrderButton.jsx";
import RevealTitle from "../components/RevealTitle.jsx";
import { IconBag, IconFlame, IconPhone, IconPin } from "../components/Icons.jsx";

// spotlight that follows the pointer across a card
const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
};

export default function Branches() {
  const { t, L } = useLang();
  const icons = [IconBag, IconPhone, IconFlame, IconPin];
  return (
    <section className="fk-branches" id="branches">
      <div className="fk-branches__head">
        <RevealTitle text={t.branches.title} className="fk-h2" />
        <p className="fk-body" data-reveal>{t.branches.body}</p>
        <ul className="fk-perks" data-reveal>
          {t.branches.perks.map((p, i) => { const I = icons[i]; return <li key={p}><I size={20} /> {p}</li>; })}
        </ul>
      </div>
      <div className="fk-branches__grid">
        {BRANCHES.map((b, k) => (
          <article key={b.map} className="fk-branch fk-spot" data-reveal onPointerMove={spot} style={{ "--d": `${k * 0.12}s` }}>
            <span className="fk-branch__pin"><IconPin size={26} /></span>
            <p className="fk-branch__area">{L(b.area)}</p>
            <h3>{L(b.name)}</h3>
            <p className="fk-branch__addr">{L(b.address)}</p>
            <div className="fk-branch__actions">
              <a href={b.map} target="_blank" rel="noopener noreferrer" className="fk-btn fk-btn--ghost fk-btn--sm">{t.branches.map}</a>
              <OrderButton size="sm" />
            </div>
          </article>
        ))}
        <article className="fk-branch fk-branch--areas fk-spot" data-reveal onPointerMove={spot} style={{ "--d": "0.12s" }}>
          <span className="fk-branch__pin"><IconFlame size={26} /></span>
          <p className="fk-branch__area">{t.branches.areasTitle}</p>
          <ul className="fk-areas">
            {AREAS.map((a) => <li key={a.en}>{L(a)}</li>)}
          </ul>
        </article>
        <article className="fk-branch fk-branch--call fk-spot" data-reveal onPointerMove={spot} style={{ "--d": "0.24s" }}>
          <span className="fk-branch__pin"><IconPhone size={26} /></span>
          <p className="fk-branch__area">{t.branches.callKicker}</p>
          <h3>{t.branches.callTitle}</h3>
          <a className="fk-hotline" href={`tel:${HOTLINE.tel}`} dir="ltr">{HOTLINE.label}</a>
        </article>
      </div>
    </section>
  );
}
