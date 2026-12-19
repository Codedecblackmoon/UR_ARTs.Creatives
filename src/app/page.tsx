import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import WhoWeAre from "@/components/home/WhoWeAre";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedWork from "@/components/home/FeaturedWork";
import Process from "@/components/home/Process";
import { buildPageMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  exactTitle: true,
});

export default function HomePage() {
  return (
    <>
      <meta name="google-site-verification" content="2kSCdKGy7-a4AEOBdTTvGo6ZRYu1RiMGDcafc_dTfVE" />
      <Hero />
      <WhoWeAre />
      <ServicesOverview />
      <FeaturedWork />
      <Process />
    </>
  );
}
