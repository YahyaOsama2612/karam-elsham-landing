import { useMemo } from "react";

const COLORS = ["#FF6A13", "#FFC23A", "#13A04E", "#FFF5E4"];

export default function Confetti({ burst }) {
  const bits = useMemo(
    () => Array.from({ length: 22 }, (_, i) => ({
      a: (360 / 22) * i + Math.random() * 12,
      d: 90 + Math.random() * 110,
      c: COLORS[i % COLORS.length],
      r: Math.random() * 540,
    })),
    [burst]
  );
  if (!burst) return null;
  return (
    <div className="fk-confetti" key={burst} aria-hidden="true">
      {bits.map((b, i) => (
        <i key={i} style={{ "--a": `${b.a}deg`, "--dist": `${b.d}px`, "--c": b.c, "--r": `${b.r}deg` }} />
      ))}
    </div>
  );
}
