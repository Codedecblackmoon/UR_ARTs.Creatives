import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import ServiceCard from "@/components/ui/ServiceCard";
import ProcessSteps from "@/components/ui/ProcessSteps";
import ScrollingColumns, { type ScrollColumnConfig } from "@/components/shared/ScrollingColumns";
import { PROCESS, SERVICES } from "@/lib/siteData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Services",
  description:
    "Six ways we give your brand a fighting chance: Web Design & Development, Branding, SEO, Paid Ads, Graphic Design, and 3D Modeling & Animation.",
  path: "/services",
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

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Services"
        subtitle="Six ways we give your brand a fighting chance take one, or take the lot. Everything is built to work together."
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="  mt-16 grid gap-x-6 gap-y-16 sm:grid-cols-1 lg:grid-cols-2">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <ProcessSteps steps={PROCESS} />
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
