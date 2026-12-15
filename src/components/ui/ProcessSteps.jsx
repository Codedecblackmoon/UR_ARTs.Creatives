"use client";

import { motion } from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  COLORS — edit these to restyle the cards                                   */
/*                                                                            */
/*  panel  : inner panel background + border                                  */
/*  number : step number color                                                */
/*  title  : title color        text : description color                      */
/*  pin    : pin icon color (sits on the white outer card)                    */
/* -------------------------------------------------------------------------- */
const THEMES = {
  red: {
    panel: "bg-primary/10 border-primary/20",
    number: "text-primary",
    title: "text-neutral-800",
    text: "text-neutral-500",
    pin: "text-primary",
  },
  neutral: {
    panel: "bg-neutral-100 border-neutral-200",
    number: "text-neutral-900",
    title: "text-neutral-800",
    text: "text-neutral-500",
    pin: "text-neutral-900",
  },
  solid: {
    panel: "bg-primary border-primary",
    number: "text-white",
    title: "text-white",
    text: "text-white/85",
    pin: "text-primary",
  },
};

// Cards cycle through these in order. Override per step with `theme: "solid"` in PROCESS.
const THEME_ORDER = ["red", "neutral", "solid"];

/* -------------------------------------------------------------------------- */
/*  LAYOUT (desktop zig-zag) — tweak these if your text is longer/shorter       */
/* -------------------------------------------------------------------------- */
const STEP_Y = 210; // vertical distance between one card and the next
const CARD_H = 270; // approximate card height (used for the container + path)
const LEFT_X = 240; // x of the left card's center, in a 1000-wide canvas
const RIGHT_X = 760; // x of the right card's center

const Pin = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
  </svg>
);

function StepCard({ item, index }) {
  const isLeft = index % 2 === 0;
  const theme = THEMES[item.theme] ?? THEMES[THEME_ORDER[index % THEME_ORDER.length]];

  return (
    <div
      // `--top` is only used from md up (md:top-[var(--top)]), so mobile stays a normal stacked list
      style={{ "--top": `${index * STEP_Y}px` }}
      className={`relative z-10 mx-auto w-full max-w-sm transition-transform duration-300 hover:z-30 hover:scale-105 md:absolute md:mx-0 md:w-[280px] md:top-[var(--top)] ${
        isLeft
          ? "rotate-[3deg] md:left-[10%] md:rotate-[7deg]"
          : "-rotate-[3deg] md:right-[10%] md:-rotate-[7deg]"
      }`}
    >
      <div className="rounded-[25px] border border-neutral-100 bg-white p-2 shadow-[0px_14px_28px_0px_rgba(0,0,0,0.35)]">
        <Pin className={`z-20 mx-auto mb-6 h-8 w-8 ${theme.pin}`} />
        <div className={`relative flex h-full flex-col overflow-hidden rounded-[15px] border p-[15px] ${theme.panel}`}>
          <span className={`mb-5 font-display text-5xl font-extrabold leading-none ${theme.number}`}>
            {item.step}
          </span>
          <h3 className={`mb-[10px] font-display text-2xl font-bold uppercase leading-none ${theme.title}`}>
            {item.title}
          </h3>
          <p className={`text-sm/5 tracking-tight ${theme.text}`}>{item.text}</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ProcessSteps — pass the PROCESS array from siteData.js                      */
/* -------------------------------------------------------------------------- */
/** @param {{ steps?: Array<{ step: string; title: string; text: string; theme?: string }>; className?: string }} props */
export default function ProcessSteps({ steps = [], className = "" }) {
  const count = steps.length;
  if (!count) return null;

  const height = (count - 1) * STEP_Y + CARD_H;

  // Curved dashed line that runs behind the cards, from each card's center to the next
  const points = steps.map((_, i) => ({
    x: i % 2 === 0 ? LEFT_X : RIGHT_X,
    y: i * STEP_Y + CARD_H / 2,
  }));
  const k = 0.9; // curve tension
  const pathD = points.reduce((d, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const a = points[i - 1];
    const dx = p.x - a.x;
    return `${d} C ${a.x + dx * k} ${a.y}, ${p.x - dx * k} ${p.y}, ${p.x} ${p.y}`;
  }, "");

  return (
    <div className={`relative mx-auto w-full max-w-[1000px] ${className}`}>
      <div
        className="relative flex flex-col gap-10 md:block md:h-[var(--h)]"
        style={{ "--h": `${height}px` }}
      >
        {count > 1 && (
          <svg
            className="pointer-events-none absolute left-0 top-0 z-0 hidden h-full w-full md:block"
            viewBox={`0 0 1000 ${height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d={pathD}
              stroke="currentColor"
              className="text-#ca0000/35"
              strokeWidth="2"
              strokeDasharray="8 6"
              strokeLinecap="round"
              fill="none"
              vectorEffect="non-scaling-stroke"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -140 }} // multiple of 14 (8+6) so the loop is seamless
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        )}

        {steps.map((item, index) => (
          <StepCard key={item.step} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}