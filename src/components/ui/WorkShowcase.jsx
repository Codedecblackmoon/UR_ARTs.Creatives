"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const DETERMINISTIC_TILTS = [-7, 5, -4, 8, -6, 3];

/* -------------------------------------------------------------------------- */
/*  STYLE — edit these classes to restyle the showcase                         */
/* -------------------------------------------------------------------------- */
const STYLE = {
  name: "text-foreground", // project title
  designation: "text-primary", // category / year line
  quote: "text-muted-foreground", // description text
  outline: "border border-black/160 hover:border-primary", // 1px image outline (+ hover color)
  outerRounding: "rounded-[19px]",
  innerRounding: "rounded-[18px]",
};

/* -------------------------------------------------------------------------- */
/*  Gradient-outline button (local stand-in for the reference's HalomotButton)  */
/* -------------------------------------------------------------------------- */
function HaloButton({ children, to, onClick, className = "" }) {
  const outer = `group/btn inline-flex rounded-full p-px transition-transform hover:scale-[1.03] ${className}`;
  const inner = (
    <span className="flex h-full w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-white transition-colors group-hover/btn:bg-primary">
      {children}
    </span>
  );
  return to ? (
    <Link href={to} className={outer}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={outer}>
      {inner}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  WorkShowcase                                                               */
/*  props:                                                                     */
/*    projects         — the WORK array from siteData.js                       */
/*    autoplay         — auto-advance every 5s (default false)                 */
/*    imageAspectRatio — width / height of the image stack (default 1.37)      */
/* -------------------------------------------------------------------------- */
/** @param {{ projects?: Array<any>; autoplay?: boolean; imageAspectRatio?: number }} props */
export default function WorkShowcase({ projects = [], autoplay = false, imageAspectRatio = 1.37 }) {
  const [active, setActive] = useState(0);
  const router = useRouter();
  const count = projects.length;

  const rotations = projects.map((_, i) => DETERMINISTIC_TILTS[i % DETERMINISTIC_TILTS.length]);

  const next = () => setActive((i) => (i + 1) % count);
  const prev = () => setActive((i) => (i - 1 + count) % count);

  useEffect(() => {
    if (!autoplay || count < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % count), 5000);
    return () => clearInterval(id);
  }, [autoplay, count]);

  if (!count) return null;
  const current = projects[active];
  const blurb = current.solution || current.challenge || "";

  return (
    <div className="mx-auto w-full pt-10 antialiased">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* ------------------------- Image stack ------------------------- */}
        <div className="w-full">
          <div className="relative" style={{ paddingTop: `${(1 / imageAspectRatio) * 100}%` }}>
            {projects.map((project, index) => {
              const on = index === active;
              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, scale: 0.9, rotate: rotations[index] }}
                  animate={{
                    opacity: on ? 1 : 0.7,
                    scale: on ? 1 : 0.95,
                    rotate: on ? 0 : rotations[index],
                    zIndex: on ? 50 : count + 2 - index,
                    y: on ? [0, -80, 0] : 0,
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0 origin-bottom cursor-pointer"
                  // active card opens the case study, other cards come to the front
                  onClick={() => (on ? router.push(`/work/${project.slug}`) : setActive(index))}
                >
                  <div
                    className={`h-full w-full p-px transition-colors duration-300 ${STYLE.outerRounding} ${STYLE.outline}`}
                  >
                    <div className={`relative h-full w-full overflow-hidden ${STYLE.innerRounding}`}>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 92vw, 560px"
                        draggable={false}
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* --------------------------- Text + buttons --------------------------- */}
        <div className="flex w-full flex-col justify-between py-4">
          <motion.div
            key={active}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <h3 className={`font-display text-3xl font-extrabold leading-tight ${STYLE.name}`}>
              {current.title}
            </h3>
            <p className={`mt-2 text-sm font-semibold uppercase tracking-widest ${STYLE.designation}`}>
              {current.category}
              {current.year ? ` · ${current.year}` : ""}
            </p>

            {/* Word-by-word blur-in */}
            <p className={`mt-5 text-lg leading-relaxed ${STYLE.quote}`}>
              {blurb.split(" ").map((word, i) => (
                <motion.span
                  key={`${active}-${i}`}
                  initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                  animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut", delay: 0.02 * i }}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-4 pt-10 lg:pt-8">
            <button
                type="button"
                onClick={prev}
                className=" w-[140px] flex items-center justify-center  gap-2 rounded-full border-2 border-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-white"
                > <ArrowLeft className="h-4 w-4" /> Previous
            </button>
            <button
                type="button"
                onClick={next}
                className=" w-[140px] flex items-center justify-center gap-2 rounded-full border-2 border-foreground px-6 py-3 text-sm font-semibold transition-colors hover:bg-foreground hover:text-white"
                > <ArrowRight className="h-4 w-4" /> Next
            </button>
            
            <HaloButton to={`/work/${current.slug}`} className="min-w-[180px] flex-1  pl-6">
              View case study <ArrowUpRight className="h-4 w-4" />
            </HaloButton>
          </div>
        </div>
      </div>
    </div>
  );
}