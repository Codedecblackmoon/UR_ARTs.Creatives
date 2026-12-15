import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import ShortVersionCard from "@/components/ui/ShortVersionCard";
import Process from "@/components/home/Process";
import { ABOUT } from "@/lib/siteData";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "A small, senior Johannesburg design studio obsessed with work that performs — giving ambitious brands a fighting chance.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We give brands a fighting chance"
        subtitle="A small, senior studio obsessed with work that performs — not just work that looks good."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="font-display text-primary text-3xl font-extrabold uppercase">Our story</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {ABOUT.story.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
          <ShortVersionCard />
        </div>
      </section>

      <section className="bg-foreground py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold uppercase">What we stand for</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.values.map((value) => (
              <div key={value.title} className="border-t-2 border-white/15 pt-6">
                <h3 className="font-display text-xl font-bold uppercase">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />
    </>
  );
}
