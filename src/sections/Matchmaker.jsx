import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext.jsx";
import { ALL_ITEMS, MOODS } from "../data/menu.js";
import { useInView } from "../hooks/useInView.js";
import { prefersReduced } from "../lib/motion.js";
import Photo from "../components/Photo.jsx";
import Price from "../components/Price.jsx";
import Pills from "../components/Pills.jsx";
import Confetti from "../components/Confetti.jsx";
import OrderButton from "../components/OrderButton.jsx";
import RevealTitle from "../components/RevealTitle.jsx";
import { IconDice } from "../components/Icons.jsx";

/* "Can't decide?" slot reel.
   All photos sit in one vertical strip that is moved with a single CSS
   transform transition, so the spin is GPU-smooth and nothing around it
   changes size (no page jumps). */
const LOOPS = 6;          // how many times the pool repeats in the strip
const SPIN_MS = 3600;     // spin length
const BULBS = 20;

// bulb positions around the frame (percent), clockwise from the top-left corner
const bulbPos = Array.from({ length: BULBS }, (_, i) => {
  const p = (i / BULBS) * 4;
  const side = Math.floor(p);
  const f = p - side;
  const a = 2.6, b = 97.4;
  const span = (x) => a + (b - a) * x;
  if (side === 0) return { left: span(f), top: a };
  if (side === 1) return { left: b, top: span(f) };
  if (side === 2) return { left: span(1 - f), top: b };
  return { left: a, top: span(1 - f) };
});

export default function Matchmaker({ onOpen }) {
  const { t, L } = useLang();
  const [mood, setMood] = useState(MOODS[0].id);
  const pool = useMemo(
    () => ALL_ITEMS.filter((x) => x.img && MOODS.find((m) => m.id === mood).cats.includes(x.cat)),
    [mood]
  );
  const strip = useMemo(() => Array.from({ length: LOOPS }, () => pool).flat(), [pool]);

  const [pos, setPos] = useState(0);         // index in the strip that sits in the window
  const [moving, setMoving] = useState(false); // transition on/off
  const [phase, setPhase] = useState("idle"); // idle | spin | done
  const [burst, setBurst] = useState(0);
  const stripRef = useRef(null);
  const sectionRef = useRef(null);
  const near = useInView(sectionRef, { threshold: 0.01 });

  useEffect(() => { setMoving(false); setPos(0); setPhase("idle"); }, [mood]);

  const spin = useCallback(() => {
    if (phase === "spin") return;
    const len = pool.length;
    const start = pos % len;
    const final = Math.floor(Math.random() * len);
    const target = start + len * (LOOPS - 2) + ((final - start + len) % len);
    if (prefersReduced()) { setPos(final); setPhase("done"); setBurst((b) => b + 1); return; }
    // 1) jump (without animation) to the same photo in the first loop
    setMoving(false);
    setPos(start);
    // 2) next frames: glide to the target in one smooth motion
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setMoving(true);
      setPhase("spin");
      setPos(target);
    }));
  }, [phase, pool.length, pos]);

  const onEnd = (e) => {
    if (e.target !== stripRef.current || e.propertyName !== "transform") return;
    setMoving(false);
    setPhase("done");
    setBurst((b) => b + 1);
  };

  const item = pool[pos % pool.length] || pool[0];
  const spinning = phase === "spin";

  return (
    <section className={`fk-match ${spinning ? "is-spinning" : ""}`} id="match" ref={sectionRef}>
      <div className="fk-pattern" aria-hidden="true" />
      <div className="fk-match__inner">
        <div className="fk-match__copy" data-reveal>
          <span className="fk-match__dice"><IconDice size={30} /></span>
          <RevealTitle text={t.match.title} className="fk-h2" />
          <p className="fk-body">{t.match.sub}</p>
          <Pills variant="dark" role="radiogroup" className="fk-pills--fill fk-pills--moods" value={mood} onChange={setMood}
            disabled={spinning} items={MOODS.map((m) => ({ id: m.id, label: t.match.moods[m.id] }))} />
          <button className="fk-btn fk-btn--spin fk-btn--lg" onClick={spin} disabled={spinning}>
            <IconDice size={22} />
            <span>{spinning ? t.match.spinning : phase === "done" ? t.match.again : t.match.spin}</span>
          </button>
        </div>

        <div className="fk-match__machine" data-reveal>
          <div className={`fk-reel is-${phase}`} style={{ "--spin-ms": `${SPIN_MS}ms` }}>
            <div className="fk-reel__window">
              <div
                ref={stripRef}
                className="fk-reel__strip"
                onTransitionEnd={onEnd}
                style={{
                  transform: `translate3d(0, ${(-pos * 100) / strip.length}%, 0)`,
                  transition: moving ? `transform ${SPIN_MS}ms cubic-bezier(.12,.68,.1,1)` : "none",
                }}
              >
                {strip.map((p, i) => (
                  <div className="fk-reel__cell" key={i}>
                    {(near || i === pos) && <Photo file={p.img} alt={i === pos ? L(p.name) : ""} w={480} eager />}
                  </div>
                ))}
              </div>
              <span className="fk-reel__glass" aria-hidden="true" />
            </div>
            <div className="fk-reel__bulbs" aria-hidden="true">
              {bulbPos.map((b, i) => <i key={i} style={{ left: `${b.left}%`, top: `${b.top}%`, "--i": i }} />)}
            </div>
            <Confetti burst={phase === "done" ? burst : 0} />
          </div>

          <div className="fk-reel__info" aria-live="polite">
            <p className="fk-reel__label">{phase === "done" ? t.match.pick : spinning ? t.match.spinning : t.match.idle}</p>
            <h3>{spinning ? "• • •" : L(item.name)}</h3>
            <div className="fk-reel__row">
              <Price v={item.price} className={spinning ? "is-ghost" : ""} />
              <div className={`fk-reel__actions ${phase === "done" ? "" : "is-hidden"}`}>
                <button className="fk-btn fk-btn--ghost fk-btn--sm" onClick={() => onOpen(item)} tabIndex={phase === "done" ? 0 : -1}>
                  {t.menu.details}
                </button>
                <OrderButton size="sm">{t.match.cta}</OrderButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
