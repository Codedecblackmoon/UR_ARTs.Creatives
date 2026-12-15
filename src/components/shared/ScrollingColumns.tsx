"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ImageIcon } from "lucide-react";

export type ColumnTile = {
  src: StaticImageData | string;
  alt: string;
  ratio: string;
};

export type ScrollColumnConfig = {
  direction: "up" | "down";
  duration: number;
  tiles: ColumnTile[];
};

function Tile({ src, alt, ratio }: ColumnTile) {
  const hasImage = Boolean(src);

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl ${ratio}`}>
      {hasImage ? (
        typeof src === "string" ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 45vw, 280px"
            draggable={false}
            className="object-cover"
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            sizes="(max-width: 1024px) 45vw, 280px"
            draggable={false}
            className="h-full w-full object-cover"
          />
        )
      ) : (
        <div className="grid h-full w-full place-items-center border-2 border-dashed border-white/20 bg-white/[0.06] text-white/40">
          <div className="flex flex-col items-center gap-2">
            <ImageIcon className="h-8 w-8" />
            <span className="text-xs font-semibold uppercase tracking-widest">Image</span>
          </div>
        </div>
      )}
    </div>
  );
}

function ScrollColumn({
  direction,
  duration,
  tiles,
  animate,
}: ScrollColumnConfig & { animate: boolean }) {
  const reduce = useReducedMotion();
  const animated = animate && !reduce;

  const group = (key: string) => (
    <div
      key={key}
      className="flex flex-col gap-5 pb-5"
      aria-hidden={key === "b" ? "true" : undefined}
    >
      {tiles.map((tile, i) => (
        <Tile key={i} {...tile} />
      ))}
    </div>
  );

  return (
    <motion.div
      className="flex flex-col"
      animate={animated ? { y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"] } : undefined}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      {group("a")}
      {group("b")}
    </motion.div>
  );
}

export default function ScrollingColumns({
  columns,
  animate = true,
}: {
  columns: ScrollColumnConfig[];
  animate?: boolean;
}) {
  return (
    <div className="absolute inset-0 grid grid-cols-2 gap-5 px-8 sm:px-12 lg:px-0 lg:pr-12">
      {columns.map((col, i) => (
        <ScrollColumn key={i} {...col} animate={animate} />
      ))}
    </div>
  );
}
