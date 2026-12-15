import { Globe, Fingerprint, Search, Target, PenTool, Share2 } from "lucide-react";

export const SERVICE_ICONS = {
  "web-design": Globe,
  branding: Fingerprint,
  seo: Search,
  "paid-ads": Target,
  "graphic-design": PenTool,
  "3D Modeling": Share2,
} as const;

export function getServiceIcon(slug: string) {
  return (SERVICE_ICONS as Record<string, typeof Globe>)[slug] ?? Globe;
}

export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  switch (slug) {
    case "branding":
      return <Fingerprint className={className} />;
    case "seo":
      return <Search className={className} />;
    case "paid-ads":
      return <Target className={className} />;
    case "graphic-design":
      return <PenTool className={className} />;
    case "3D Modeling":
      return <Share2 className={className} />;
    case "web-design":
    default:
      return <Globe className={className} />;
  }
}
