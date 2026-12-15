import Image from "next/image";
import back from "../../assets/about.png";

const DEFAULT_ITEMS = [
  "+ Small, senior team, no hand-offs.",
  "+ Design and marketing under one roof.",
  "+ Honest advice and clear pricing.",
  "+ Built for measurable results.",
];

export default function ShortVersionCard({
  title = "The short version",
  items = DEFAULT_ITEMS,
  className = "",
}) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center text-primary-foreground ${className}`}
    >
      {/* Background image */}
      <Image
        src={back}
        alt=""
        aria-hidden="true"
        sizes="(max-width: 1024px) 100vw, 40vw"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full select-none object-fill drop-shadow-[0_22px_16px_rgba(0,0,0,0.30)]"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8 py-16 text-center sm:px-12">
        <h3 className="pb-5 font-display text-2xl font-extrabold uppercase">{title}</h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}