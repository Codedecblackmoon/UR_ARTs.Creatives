import { PROCESS } from "@/lib/siteData";
import ProcessSteps from "@/components/ui/ProcessSteps";
import ScrollingColumns from "@/components/shared/ScrollingColumns";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import image1 from "../../assets/01.png";
import image2 from "../../assets/02.png";
import image3 from "../../assets/03.png";
import image4 from "../../assets/04.png";
import image5 from "../../assets/05.png";
import image6 from "../../assets/06.png";
import image7 from "../../assets/07.png";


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
      { src: image1, alt: "Image 1", ratio: "aspect-[540/540]" },
      { src: image2, alt: "Image 2", ratio: "aspect-[540/540]" },
      { src: image3, alt: "Image 3", ratio: "aspect-[540/540]" },
      { src: image7, alt: "Image 7", ratio: "aspect-[540/675]" },
    ],
  },
  {
    direction: "down",
    duration: 48,
    tiles: [
      { src: image4, alt: "Image 4", ratio: "aspect-[540/540]" },
      { src: image5, alt: "Image 5", ratio: "aspect-[540/540]" },
      { src: image6, alt: "Image 6", ratio: "aspect-[540/675]" },
    ],
  },
];

const ANIMATE = true; // set to false for a static (non-scrolling) image grid
const EYEBROW = "Let's work together";

export default function Process() {
  return (
    <section className="bg-foreground py-20 text-white lg:py-28 rounded-t-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
            How we work
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none lg:text-5xl">
            Our process
          </h2>
          <p className="mt-4 text-white/70">
            Four clear steps from first conversation to measurable growth.
          </p>
        </div>

        <div className="mt-14">
          <ProcessSteps steps={PROCESS} />
        </div>

         <div className=" px-4 py-16 sm:px-6 lg:px-8 lg:py-24 mx-auto grid max-w-7xl overflow-hidden rounded-3xl bg-foreground text-white lg:min-h-[560px] lg:grid-cols-2">
          {/* ------------------------------ Text ------------------------------ */}
          <div className="flex flex-col items-start justify-center px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
            <p className="text-sm font-semibold text-primary">{EYEBROW}</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
              Ready to get started?
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 lg:text-lg">
              Tell us where you want to be. We&apos;ll build the brand, the website ando the campaigns to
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
          <div className="relative h-[380px] overflow-hidden lg:h-auto px-10">
            <ScrollingColumns columns={COLUMNS} animate={ANIMATE} />
          </div>
        </div>
      </div>
    </section>
  );
}