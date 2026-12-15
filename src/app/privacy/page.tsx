import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/shared/LegalDocumentView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How UR ARTs Creatives collects, uses, and protects your personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <LegalDocumentView doc="privacy" />;
}
