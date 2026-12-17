import { useLang } from "../i18n/LangContext.jsx";
import { STRIP, byId } from "../data/menu.js";
import Photo from "../components/Photo.jsx";
import OrderButton from "../components/OrderButton.jsx";

export default function FinalCta() {
  const { t } = useLang();
  const row = [...STRIP, ...STRIP];
  return (
    <section className="fk-final">
      <div className="fk-final__strip" aria-hidden="true">
        <div className="fk-final__track">
          {row.map((id, i) => <Photo key={i} file={byId(id).img} w={420} eager />)}
        </div>
      </div>
      <div className="fk-final__shade" aria-hidden="true" />
      <div className="fk-final__inner" data-reveal>
        <h2 className="fk-final__title fk-wobble">{t.final.title}</h2>
        <p className="fk-final__sub">{t.final.sub}</p>
        <OrderButton size="xl">{t.final.cta}</OrderButton>
      </div>
    </section>
  );
}
