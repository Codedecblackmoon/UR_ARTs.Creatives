import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/shared/LegalDocumentView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service governing projects, deliverables, intellectual property, and website usage at UR ARTs Creatives.",
  path: "/terms",
});

export default function TermsPage() {
  return <LegalDocumentView doc="terms" />;
}
