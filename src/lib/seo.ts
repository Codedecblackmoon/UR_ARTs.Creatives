import type { Metadata } from "next";

export const SITE_URL = "https://urarts.co.za";
export const SITE_NAME = "UR ARTs Creatives";
export const DEFAULT_TITLE = "UR ARTs Creatives — Bold Design Agency cented in creativity";
export const DEFAULT_DESCRIPTION =
  "Giving you a fighting chance. UR ARTs Creatives is a design agency specializing in web design & development, branding, SEO, paid ads, graphic design, and 3D modeling & animation.";
export const OG_IMAGE_URL = "/urarts_icon.png";
export const OG_IMAGE_ABSOLUTE_URL = `${SITE_URL}${OG_IMAGE_URL}`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = "image/webp";

export function buildPageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE_URL,
  type = "website",
  exactTitle = false,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  exactTitle?: boolean;
  noIndex?: boolean;
}): Metadata {
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = exactTitle ? title : `${title} | ${SITE_NAME}`;
  const isWebp = image.toLowerCase().endsWith(".webp");
  const absoluteImageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  const imageAlt = exactTitle ? title : `${SITE_NAME} — ${title}`;

  return {
    title: exactTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      type,
      locale: "en_ZA",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          secureUrl: absoluteImageUrl,
          ...(isWebp ? { type: OG_IMAGE_TYPE } : {}),
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          secureUrl: absoluteImageUrl,
          ...(isWebp ? { type: OG_IMAGE_TYPE } : {}),
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: imageAlt,
        },
      ],
    },
    other: {
      thumbnail: absoluteImageUrl,
    },
  };
}
