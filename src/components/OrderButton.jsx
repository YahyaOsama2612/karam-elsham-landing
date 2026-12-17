import { useRef } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { ORDER_URL } from "../data/site.js";
import { useMagnetic } from "../hooks/useMagnetic.js";
import { IconArrow, IconBag } from "./Icons.jsx";

export default function OrderButton({ children, size = "md", className = "", arrow, magnetic = true }) {
  const { t } = useLang();
  const ref = useRef(null);
  useMagnetic(ref, { enabled: magnetic });
  return (
    <a ref={ref} href={ORDER_URL} target="_blank" rel="noopener noreferrer"
      className={`fk-btn fk-btn--order fk-btn--${size} ${arrow ? "has-arrow" : ""} ${className}`}>
      <IconBag size={size === "lg" || size === "xl" ? 22 : 19} />
      <span>{children || t.order}</span>
      {arrow && <span className="fk-btn__arrow"><IconArrow size={18} /></span>}
    </a>
  );
}
