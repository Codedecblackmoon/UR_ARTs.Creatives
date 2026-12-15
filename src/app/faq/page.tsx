import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import FaqAccordion from "@/components/shared/FaqAccordion";
import ScrollingColumns, { type ScrollColumnConfig } from "@/components/shared/ScrollingColumns";
import { FAQS } from "@/lib/siteData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about working with UR ARTs Creatives: project costs, timelines, ongoing support, and how to get started.",
  path: "/faq",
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

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="Questions"
        title="Frequently asked"
        subtitle="Everything you might want to know before we start working together. Still curious? Just ask."
      />

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <FaqAccordion items={FAQS} />
      </section>

      <div className=" bg-primary">
        <div className=" px-4 py-16 sm:px-6 lg:px-8 lg:py-24 mx-auto grid max-w-7xl overflow-hidden rounded-3x text-white lg:min-h-[560px] lg:grid-cols-2">
          <div className="relative h-[380px] overflow-hidden lg:h-auto">
            <ScrollingColumns columns={COLUMNS} animate={ANIMATE} />
          </div>

          <div className="flex flex-col items-start justify-center px-8 py-14 sm:px-12 lg:px-16 lg:py-20">
            <p className="text-sm font-semibold text-foreground">{EYEBROW}</p>
            <h2 className="mt-4 font-display text-4xl text-white font-extrabold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
              Still have a question?
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white lg:text-lg">
              Send it our way — we&apos;ll get back to you with a straight answer.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex bg-white items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-foreground transition-transform hover:scale-105"
            >
              Get in touch <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
