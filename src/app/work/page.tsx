import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import WorkShowcase from "@/components/ui/WorkShowcase";
import ScrollingColumns, { type ScrollColumnConfig } from "@/components/shared/ScrollingColumns";
import { WORK } from "@/lib/siteData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Work",
  description:
    "Selected work and case studies from UR ARTs Creatives: brands, websites, SEO, and marketing campaigns built for measurable results.",
  path: "/work",
});

const COLUMNS: ScrollColumnConfig[] = [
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

const ANIMATE = true;
const EYEBROW = "Let's work together";

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work"
        title="Work"
        subtitle="A look at the brands, websites and campaigns we've built — and the results they delivered."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-12">
          <WorkShowcase projects={WORK} />
        </div>
      </div>

      <div className=" px-4 py-16 sm:px-6 lg:px-8 lg:py-24 mx-auto grid max-w-7xl overflow-hidden rounded-3x text-foreground lg:min-h-[560px] lg:grid-cols-2">
        <div className="flex flex-col items-start justify-center px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
          <p className="text-sm font-semibold text-primary">{EYEBROW}</p>
          <h2 className="mt-4 font-display text-4xl text-foreground font-extrabold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
            Ready to get started?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground lg:text-lg">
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

        <div className="relative h-[380px] overflow-hidden lg:h-auto">
          <ScrollingColumns columns={COLUMNS} animate={ANIMATE} />
        </div>
      </div>
    </>
  );
}
