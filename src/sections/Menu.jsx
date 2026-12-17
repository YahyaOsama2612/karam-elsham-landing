import { useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { ADDONS, ALL_ITEMS, MENU } from "../data/menu.js";
import { ORDER_URL } from "../data/site.js";
import { flyToOrder, tilt, untilt } from "../lib/motion.js";
import Photo from "../components/Photo.jsx";
import Price from "../components/Price.jsx";
import Pills from "../components/Pills.jsx";
import RevealTitle from "../components/RevealTitle.jsx";
import { IconBag, IconSearch, IconX } from "../components/Icons.jsx";

// Arabic-friendly search: ignore diacritics and common spelling variants
const norm = (s) => s.toLowerCase()
  .replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();

function MenuCard({ item, index, onOpen }) {
  const { t, L } = useLang();
  const order = (e) => {
    const img = e.currentTarget.closest(".fk-card")?.querySelector(".fk-card__media img, .fk-card__media .fk-ph");
    flyToOrder(img);
  };
  return (
    <article className="fk-card" style={{ "--i": index }} onPointerMove={tilt} onPointerLeave={untilt}>
      <button className="fk-card__open" onClick={() => onOpen(item)} aria-label={`${t.menu.details}: ${L(item.name)}`}>
        <div className="fk-card__media">
          <Photo file={item.img} alt={L(item.name)} w={520} sizes="(max-width: 640px) 46vw, 300px" />
          <span className="fk-card__shine" aria-hidden="true" />
          <Price v={item.price} />
        </div>
      </button>
      <div className="fk-card__body">
        <h3>{L(item.name)}</h3>
        <p className="fk-card__alt">{L(item.name, true)}</p>
        {L(item.desc) && <p className="fk-card__desc">{L(item.desc)}</p>}
        <a className="fk-card__cta" href={ORDER_URL} target="_blank" rel="noopener noreferrer" onClick={order}
          aria-label={`${t.menu.cta}: ${L(item.name)}`}>
          <IconBag size={17} /> {t.menu.cta}
        </a>
      </div>
    </article>
  );
}

export default function Menu({ onOpen }) {
  const { t, L } = useLang();
  const [tab, setTab] = useState(MENU[0].id);
  const [q, setQ] = useState("");
  const query = norm(q);
  const list = query
    ? ALL_ITEMS.filter((i) => norm(`${i.name.ar} ${i.name.en} ${i.desc.ar} ${i.desc.en}`).includes(query))
    : MENU.find((c) => c.id === tab).items;

  return (
    <section className="fk-menu" id="menu">
      <div className="fk-menu__head">
        <div>
          <RevealTitle text={t.menu.title} className="fk-h2 fk-h2--dark" />
          <p className="fk-body fk-body--dark" data-reveal>{t.menu.sub(ALL_ITEMS.length)}</p>
        </div>
        <label className="fk-search" data-reveal>
          <IconSearch size={20} />
          <input type="search" id="fk-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.menu.search} />
          {q && <button onClick={() => setQ("")} aria-label={t.menu.clear}><IconX size={18} /></button>}
        </label>
      </div>

      {!query && (
        <div className="fk-menu__tabs">
          <Pills variant="light" value={tab} onChange={setTab}
            items={MENU.map((c) => ({ id: c.id, label: L(c.label), badge: c.items.length }))} />
        </div>
      )}
      {query && <p className="fk-results">{list.length ? t.menu.results(list.length) : t.menu.empty(q)}</p>}

      <div className="fk-grid" key={query ? `q-${query}` : tab} role="tabpanel">
        {list.map((item, k) => <MenuCard key={item.id} item={item} index={k} onOpen={onOpen} />)}
      </div>

      {ADDONS.length > 0 && <div className="fk-addons" data-reveal>
        <span className="fk-addons__title">{t.menu.addons}</span>
        {ADDONS.map((a) => <span key={a.en} className="fk-addon">{L(a)} <b>+{a.price} {t.cur}</b></span>)}
      </div>}
    </section>
  );
}
