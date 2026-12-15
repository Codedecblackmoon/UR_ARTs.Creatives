import Image from "next/image";

/**
 * @param {{
 *   eyebrow?: string;
 *   title: string;
 *   subtitle?: string;
 *   image?: any;
 *   ima?: any;
 *   imageAlt?: string;
 * }} props
 */
export default function PageHero({
  eyebrow = undefined,
  title,
  subtitle = undefined,
  image = undefined,
  ima = image,
  imageAlt = "",
}) {
  const Art = image ?? ima;

  return (
    <section className="relative overflow-hidden bg-foreground py-20 text-white lg:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div> 
          {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
            {eyebrow}
          </p>
          )}
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && <p className="mt-5 max-w-2xl leading-relaxed text-white/75">{subtitle}</p>}
        </div>
        {Art && (
          <div className="pointer-events-none absolute -right-1 -top-10 sm:-top-25 z-10 aspect-square w-[36%] sm:w-[26%] select-none pr-0  sm:pr-10">
            {typeof Art === "function" ? (
              <Art className="h-full w-full object-contain" draggable={false} />
            ) : typeof Art === "string" ? (
              <Image src={Art} alt={imageAlt} fill sizes="(max-width: 640px) 36vw, 26vw" className="object-contain" draggable={false} priority />
            ) : (
              <Image src={Art} alt={imageAlt} sizes="(max-width: 640px) 36vw, 26vw" className="h-full w-full object-contain" draggable={false} priority />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

