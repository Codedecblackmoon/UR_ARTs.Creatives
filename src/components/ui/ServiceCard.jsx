"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/lib/serviceIcons";

/* -------------------------------------------------------------------------- */
/*  COLORS — edit these to change the look of each card                        */
/*                                                                            */
/*  card    : main rectangle background                                       */
/*  title   : title text color                                                */
/*  text    : description text color                                          */
/*  explore : "Explore" pill (background + text color)                        */
/*  icon    : bottom-right icon pill (background + icon color)                */
/*  outline : thin outline color (any CSS color)                              */
/* -------------------------------------------------------------------------- */
export const THEMES = {
  white: {
    card: "bg-white",
    title: "text-black",
    text: "text-black/80",
    explore: "bg-white text-primary",
    icon: "bg-white text-black",
    outline: "#000",
  },
  red: {
    card: "bg-primary",
    title: "text-white",
    text: "text-white/90",
    explore: "bg-white text-primary",
    icon: "bg-black text-white",
    outline: "#000",
  },
  black: {
    card: "bg-black",
    title: "text-white",
    text: "text-white/85",
    explore: "bg-primary text-white",
    icon: "bg-white text-black",
    outline: "#000",
  },
  whiteAlt: {
    card: "bg-white",
    title: "text-black",
    text: "text-black/80",
    explore: "bg-black text-white",
    icon: "bg-primary text-white",
    outline: "#000",
  },
};

// Cards cycle through these themes in order (white, red, black, whiteAlt, white, ...)
const THEME_ORDER = ["white", "red", "black", "whiteAlt"];

// Per-service override: add `theme: "red"` (a key from THEMES) or
// `theme: { card: "bg-sky-500", explore: "bg-black text-white" }` (partial override)
// to any entry in SERVICES. Otherwise the order above is used.
function resolveTheme(service, index) {
  const t = service.theme;
  if (t && typeof t === "object") return { ...THEMES.white, ...t };
  return THEMES[t] ?? THEMES[THEME_ORDER[index % THEME_ORDER.length]];
}

/* -------------------------------------------------------------------------- */
/*  SHAPE — dimensions (px) used to draw the clip-path                         */
/* -------------------------------------------------------------------------- */
const PILL_H = 42; // height of the two bottom pills
const GAP = 8; // space between the main rectangle and the pills
const EXPLORE_W = 124; // width of the "Explore" pill
const ICON_W = 64; // width of the icon pill
const BORDER = 2; // outline thickness (set to 0 to remove the outline)

const n = (v) => +v.toFixed(2);

// Builds the card outline: big rounded rectangle + a "foot" that drops down between the two pills.
// `d` shifts the corner radii so the inner (fill) layer stays concentric with the outline layer.
function buildPath(w, h, d = 0) {
  const R = 24 + d; // main rectangle corner radius
  const b = 16 + d; // foot bottom corner radius
  const f = 10 - d; // concave fillet where the foot meets the rectangle
  const M = h - PILL_H - GAP; // y where the main rectangle ends
  const fx1 = EXPLORE_W + GAP; // foot left edge
  const fx2 = w - ICON_W - GAP; // foot right edge

  return [
    `M ${R} 0`,
    `H ${n(w - R)}`,
    `A ${R} ${R} 0 0 1 ${n(w)} ${R}`,
    `V ${n(M - R)}`,
    `A ${R} ${R} 0 0 1 ${n(w - R)} ${n(M)}`,
    `H ${n(fx2 + f)}`,
    `A ${f} ${f} 0 0 0 ${n(fx2)} ${n(M + f)}`,
    `V ${n(h - b)}`,
    `A ${b} ${b} 0 0 1 ${n(fx2 - b)} ${n(h)}`,
    `H ${n(fx1 + b)}`,
    `A ${b} ${b} 0 0 1 ${n(fx1)} ${n(h - b)}`,
    `V ${n(M + f)}`,
    `A ${f} ${f} 0 0 0 ${n(fx1 - f)} ${n(M)}`,
    `H ${R}`,
    `A ${R} ${R} 0 0 1 0 ${n(M - R)}`,
    `V ${R}`,
    `A ${R} ${R} 0 0 1 ${R} 0`,
    "Z",
  ].join(" ");
}

export default function ServiceCard({ service, index = 0 }) {
  const theme = resolveTheme(service, index);
  // Overlay image: `im` in siteData.js (a static image import, component, or URL string)
  const Art = service.im ?? service.cardImage;

  // Measure the card so the clip-path always matches its real size
  const boxRef = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ready = size.w > 0 && size.h > 0;
  const outerClip = ready ? `path('${buildPath(size.w, size.h)}')` : undefined;
  const innerClip = ready
    ? `path('${buildPath(size.w - BORDER * 2, size.h - BORDER * 2, -BORDER)}')`
    : undefined;

  return (
    <Link
      href={`/services/${encodeURIComponent(service.slug)}`}
      className="group relative block transition-all duration-300 ease-out motion-reduce:transition-none hover:-translate-y-2 hover:drop-shadow-[0_22px_16px_rgba(0,0,0,0.30)] focus-visible:-translate-y-2 focus-visible:drop-shadow-[0_22px_16px_rgba(0,0,0,0.30)]"
    >
      {/* Measured box: everything that makes up the card shape lives in here */}
      <div ref={boxRef} className="relative min-h-[270px]">
        {/* Outline layer (same shape, slightly bigger) */}
        {BORDER > 0 && (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ clipPath: outerClip, background: theme.outline }}
          />
        )}

        {/* Fill layer: the main rectangle + foot, shaped with clip-path */}
        <div
          aria-hidden="true"
          className={`absolute ${theme.card}`}
          style={{
            inset: BORDER,
            clipPath: innerClip,
          }}
        />

        {/* Text content (sits inside the main rectangle, left of the image) */}
        <div className="relative z-10 flex h-full flex-col px-7 pt-8 pb-[84px]">
          <div className="max-w-[54%]">
            <h3 className={`font-display text-2xl font-extrabold leading-tight ${theme.title}`}>
              {service.name}
            </h3>
            <p className={`mt-3 text-sm leading-relaxed ${theme.text}`}>{service.short}</p>
          </div>
        </div>

        {/* Bottom-left: Explore pill */}
        <span
          className={`absolute bottom-0 left-0 z-10 inline-flex items-center justify-center gap-1.5 rounded-full text-sm font-semibold ${theme.explore}`}
          style={{
            width: EXPLORE_W,
            height: PILL_H,
            border: `${BORDER}px solid ${theme.outline}`,
          }}
        >
          Explore
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>

        {/* Bottom-right: the service icon */}
        <span
          className={`absolute bottom-0 right-0 z-10 grid place-items-center rounded-full ${theme.icon}`}
          style={{
            width: ICON_W,
            height: PILL_H,
            border: `${BORDER}px solid ${theme.outline}`,
          }}
        >
          <ServiceIcon slug={service.slug} className="h-5 w-5 object-contain" />
        </span>
      </div>

      {/* Image overlay: sits ABOVE everything (z-30) and overhangs the top-right edge.
          Set `im: SomeImage` on the service in siteData.js; with no `im` this placeholder shows. */}
      <div className="pointer-events-none absolute -right-5 -top-10 z-30 aspect-square w-[46%] select-none">
        {typeof Art === "function" ? (
          <Art className="h-full w-full object-contain" draggable={false} />
        ) : typeof Art === "string" && Art ? (
          <Image
            src={Art}
            alt={service.imAlt || service.name}
            fill
            sizes="(max-width: 1024px) 46vw, 240px"
            className="object-contain"
            draggable={false}
          />
        ) : Art ? (
          <Image
            src={Art}
            alt={service.imAlt || service.name}
            sizes="(max-width: 1024px) 46vw, 240px"
            className="h-full w-full object-contain"
            draggable={false}
          />
        ) : (
          <div className="grid h-full w-full place-items-center rounded-2xl border-2 border-dashed border-black/50 bg-black/10 text-xs font-semibold uppercase tracking-widest text-black/60 backdrop-blur-[1px]">
            Image
          </div>
        )}
      </div>
    </Link>
  );
}