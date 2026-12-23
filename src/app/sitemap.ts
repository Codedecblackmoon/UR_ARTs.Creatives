import type { MetadataRoute } from "next";
import { OG_IMAGE_ABSOLUTE_URL, SITE_URL } from "@/lib/seo";
import { SERVICES, WORK } from "@/lib/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/work", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cookies", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${SITE_URL}/services/${encodeURIComponent(s.slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [OG_IMAGE_ABSOLUTE_URL],
  }));

  const workRoutes = WORK.map((w) => ({
    url: `${SITE_URL}/work/${encodeURIComponent(w.slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    images: [OG_IMAGE_ABSOLUTE_URL],
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: r.path === "/" ? SITE_URL : `${SITE_URL}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
      images: [OG_IMAGE_ABSOLUTE_URL],
    })),
    ...serviceRoutes,
    ...workRoutes,
  ];
}
