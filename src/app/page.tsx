import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import WhoWeAre from "@/components/home/WhoWeAre";
import ServicesOverview from "@/components/home/ServicesOverview";
import FeaturedWork from "@/components/home/FeaturedWork";
import Process from "@/components/home/Process";
import {
  buildPageMetadata,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  OG_IMAGE_URL,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
  exactTitle: true,
});

const homePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${SITE_URL}${OG_IMAGE_URL}`,
    width: 1200,
    height: 630,
  },
  thumbnailUrl: `${SITE_URL}${OG_IMAGE_URL}`,
  image: `${SITE_URL}${OG_IMAGE_URL}`,
};

export default function HomePage() {
  return (
    <>
      <meta name="google-site-verification" content="2kSCdKGy7-a4AEOBdTTvGo6ZRYu1RiMGDcafc_dTfVE" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homePageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <WhoWeAre />
      <ServicesOverview />
      <FeaturedWork />
      <Process />
    </>
  );
}
