import { Fragment } from "react";

/* Heading whose words rise from behind a mask when it scrolls into view.
   Works with the page-wide [data-reveal] observer (useReveal). */
export default function RevealTitle({ as: Tag = "h2", text, className = "", ...rest }) {
  const words = String(text).split(" ");
  return (
    <Tag className={`fk-rt ${className}`} data-reveal aria-label={text} {...rest}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="fk-rt__w" aria-hidden="true">
            <span className="fk-rt__i" style={{ "--wi": i }}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
