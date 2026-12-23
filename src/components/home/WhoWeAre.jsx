import Image from "next/image";
import A from "@/assets/urarts3d.png";
import LogoCloudBlock from "@/components/ui/logo-cloud-3";

export default function WhoWeAre() {
  return (
    <>
      <LogoCloudBlock />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-8">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex items-center gap-5">
          <Image
            src={A}
            alt="UR ARTs Creatives — Bold Design Agency"
            width={1200}
            height={630}
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="h-auto w-full rounded-2xl object-cover"
          />
        </div>
        <div>
          <h2 className="text-primary font-display text-4xl font-extrabold uppercase leading-none lg:text-5xl pb-10">
            Who are we
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground lg:text-xl">
            We&apos;re a dedicated, detail-obsessed design studio with a creative approach to every brief.
            From brand identity to websites, SEO and campaigns, we build work that&apos;s efficient,
            scalable and <span className="font-bold text-primary">impossible to ignore</span>  always with your audience and your bottom line in
            mind.
          </p>
          <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-foreground pt-5">
            Giving you a fighting chance
          </h2>
        </div>
        
      </div>
    </section>
    </>
  );
}