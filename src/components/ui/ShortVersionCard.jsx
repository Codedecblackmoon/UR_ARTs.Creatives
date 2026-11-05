import { useLayoutEffect, useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*  SHAPE — tweak these (px) to reshape the card                               */
/* -------------------------------------------------------------------------- */
const TAB_Y = 48; // how far the top/bottom tabs stick out above/below the side wings
const TAB_X_MAX = 64; // how far the tabs are inset from the left/right edges (max)
const RADIUS = 22; // outer corner radius
const FILLET = 22; // radius of the inner (concave) corners where tab meets wing
const BAND_PAD = 28; // breathing room between the text and the tabs

const n = (v) => +v.toFixed(2);

// Cross-like outline: a wide band with a taller tab on top and bottom,
// rounded on every corner (convex) and at every junction (concave).
function buildPath(w, h) {
  const R = RADIUS;
  const f = FILLET;
  const ix = Math.max(R + f + 4, Math.min(TAB_X_MAX, w * 0.15)); // tab inset from the sides
  const x1 = ix;
  const x2 = w - ix;
  const y1 = TAB_Y;
  const y2 = h - TAB_Y;

  return [
    `M ${n(x1 + R)} 0`,
    `H ${n(x2 - R)}`,
    `A ${R} ${R} 0 0 1 ${n(x2)} ${R}`,
    `V ${n(y1 - f)}`,
    `A ${f} ${f} 0 0 0 ${n(x2 + f)} ${n(y1)}`,
    `H ${n(w - R)}`,
    `A ${R} ${R} 0 0 1 ${n(w)} ${n(y1 + R)}`,
    `V ${n(y2 - R)}`,
    `A ${R} ${R} 0 0 1 ${n(w - R)} ${n(y2)}`,
    `H ${n(x2 + f)}`,
    `A ${f} ${f} 0 0 0 ${n(x2)} ${n(y2 + f)}`,
    `V ${n(h - R)}`,
    `A ${R} ${R} 0 0 1 ${n(x2 - R)} ${n(h)}`,
    `H ${n(x1 + R)}`,
    `A ${R} ${R} 0 0 1 ${n(x1)} ${n(h - R)}`,
    `V ${n(y2 + f)}`,
    `A ${f} ${f} 0 0 0 ${n(x1 - f)} ${n(y2)}`,
    `H ${R}`,
    `A ${R} ${R} 0 0 1 0 ${n(y2 - R)}`,
    `V ${n(y1 + R)}`,
    `A ${R} ${R} 0 0 1 ${R} ${n(y1)}`,
    `H ${n(x1 - f)}`,
    `A ${f} ${f} 0 0 0 ${n(x1)} ${n(y1 - f)}`,
    `V ${R}`,
    `A ${R} ${R} 0 0 1 ${n(x1 + R)} 0`,
    "Z",
  ].join(" ");
}

const DEFAULT_ITEMS = [
  "+ Small, senior team, no hand-offs.",
  "+ Design and marketing under one roof.",
  "+ Honest advice and clear pricing.",
  "+ Built for measurable results.",
];

export default function ShortVersionCard({
  title = "The short version",
  items = DEFAULT_ITEMS,
  className = "",
}) {
  // Measure the card so the clip-path always matches its real size
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const clip = size.w > 0 && size.h > 0 ? `path('${buildPath(size.w, size.h)}')` : undefined;

  return (
    // Want the hard offset shadow back? Add this class here (it follows the shape):
    // drop-shadow-[6px_6px_0_hsl(var(--foreground))]
    <div ref={ref} className={`relative text-primary-foreground drop-shadow-[6px_6px_0_hsl(var(--foreground))]${className}`}>
      {/* Shaped background */}
      <div aria-hidden="true" className="absolute inset-0 bg-primary" style={{ clipPath: clip }} />

      {/* Content sits inside the wide band, between the top and bottom tabs */}
      <div
        className="relative z-10 flex flex-col items-center justify-center px-8"
        style={{ paddingTop: TAB_Y + BAND_PAD, paddingBottom: TAB_Y + BAND_PAD }}
      >
        <h3 className="pb-5 font-display text-2xl font-extrabold uppercase">{title}</h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}