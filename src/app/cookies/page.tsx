import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/shared/LegalDocumentView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy",
  description: "How UR ARTs Creatives uses essential and analytics cookies.",
  path: "/cookies",
});

export default function CookiesPage() {
  return <LegalDocumentView doc="cookies" />;
}
