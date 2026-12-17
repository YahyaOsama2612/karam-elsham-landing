import { useEffect, useRef } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import Photo from "../components/Photo.jsx";
import Price from "../components/Price.jsx";
import OrderButton from "../components/OrderButton.jsx";
import { IconX } from "../components/Icons.jsx";

/* Large photo + details. Bottom sheet on phones, centered dialog on desktop. */
export default function QuickView({ item, onClose }) {
  const { t, L } = useLang();
  const closeRef = useRef(null);
  useEffect(() => {
    if (!item) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current && closeRef.current.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="fk-modal" role="dialog" aria-modal="true" aria-label={L(item.name)} onClick={onClose}>
      <div className="fk-modal__card" onClick={(e) => e.stopPropagation()}>
        <button className="fk-modal__x" ref={closeRef} onClick={onClose} aria-label={t.menu.close}><IconX size={22} /></button>
        <div className="fk-modal__media"><Photo file={item.img} alt={L(item.name)} w={1000} sizes="(max-width: 760px) 100vw, 560px" eager /></div>
        <div className="fk-modal__body">
          <p className="fk-card__alt">{L(item.name, true)}</p>
          <h3>{L(item.name)}</h3>
          {L(item.desc) && <p className="fk-modal__desc">{L(item.desc)}</p>}
          <div className="fk-modal__buy"><Price v={item.price} className="fk-price--xl" /><OrderButton size="lg" /></div>
        </div>
      </div>
    </div>
  );
}
