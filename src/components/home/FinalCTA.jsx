// import { Link } from "react-router-dom";
// import { ArrowRight } from "lucide-react";

// export default function FinalCTA() {
//   return (
//     <section className="bg-primary py-20 text-primary-foreground lg:py-28">
//       <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
//         <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
//           Ready to get started?
//         </h2>
//         <p className="mt-5 max-w-xl text-white/85">
//           Tell us where you want to be. We'll build the brand, the website and the campaigns to get
//           you there.
//         </p>
//         <Link
//           to="/contact"
//           className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-foreground transition-transform hover:scale-105"
//         >
//           Start a project <ArrowRight className="h-5 w-5" />
//         </Link>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollingColumns from "@/components/shared/ScrollingColumns";

/* -------------------------------------------------------------------------- */
/*  IMAGES — replace `src: ""` with your imported images                       */
/*                                                                            */
/*    import pic1 from "@/assets/cta-1.jpg";                                  */
/*    ...tiles: [{ src: pic1, alt: "Project", ratio: "aspect-[4/3]" }, ...]   */
/*                                                                            */
/*  Any tile with an empty `src` shows a placeholder.                          */
/*  direction: "up" or "down" (scroll direction)   duration: seconds per loop  */
/*  ratio: Tailwind aspect class, e.g. "aspect-square", "aspect-[4/3]"         */
/* -------------------------------------------------------------------------- */
const COLUMNS = [
  {
    direction: "up",
    duration: 40,
    tiles: [
      { src: "", alt: "", ratio: "aspect-[320/270]" },
      { src: "", alt: "", ratio: "aspect-[320/270]" },
      { src: "", alt: "", ratio: "aspect-[320/270]" },
    ],
  },
  {
    direction: "down",
    duration: 48,
    tiles: [
      { src: "", alt: "", ratio: "aspect-[4/3]" },
      { src: "", alt: "", ratio: "aspect-[16/10]" },
      { src: "", alt: "", ratio: "aspect-[4/3]" },
    ],
  },
];

const ANIMATE = true; // set to false for a static (non-scrolling) image grid
const EYEBROW = "Let's work together";

export default function FinalCTA() {
  return (
    // Outer color: change bg-primary to bg-background if you want the panel to sit on the page color
    <section className="bg-primary px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-foreground text-white lg:min-h-[560px] lg:grid-cols-2">
        {/* ------------------------------ Text ------------------------------ */}
        <div className="flex flex-col items-start justify-center px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
          <p className="text-sm font-semibold text-primary">{EYEBROW}</p>
          <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
            Ready to get started?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 lg:text-lg">
            Tell us where you want to be. We&apos;ll build the brand, the website and the campaigns to
            get you there.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Start a project <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* ------------------------- Image columns ------------------------- */}
        <div className="relative h-[380px] overflow-hidden lg:h-auto">
          <ScrollingColumns columns={COLUMNS} animate={ANIMATE} />
        </div>
      </div>
    </section>
  );
}