"use client";

import { usePathname } from "next/navigation";

const FULL_BLEED_PATHS = ["/"];

export default function MainShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFullBleed = FULL_BLEED_PATHS.includes(pathname ?? "");

  return (
    <main className={`flex-1 ${isFullBleed ? "" : "pt-16 lg:pt-20"}`}>
      {children}
    </main>
  );
}
