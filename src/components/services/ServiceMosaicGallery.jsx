import { useEffect, useState, useMemo } from "react";
import { Mosaic } from "@/lib/Mosaic";

// Graphic Design assets
import gd1 from "@/assets/design/d1.png";
import gd2 from "@/assets/design/d2.png";
import gd4 from "@/assets/design/d4.png";
import gd5 from "@/assets/design/d5.png";
import gd6 from "@/assets/design/d6.jpg";
import gd7 from "@/assets/design/d7.png";
import gd8 from "@/assets/design/d8.png";
import gd9 from "@/assets/design/d9.png";
import gd10 from "@/assets/design/d10.png";
import gd11 from "@/assets/design/d11.png";
import gd12 from "@/assets/design/d12.png";
import gd13 from "@/assets/design/d13.png";
import gd14 from "@/assets/design/d14.png";
import gd15 from "@/assets/design/d15.png";
import gd16 from "@/assets/design/d16.png";
import gd17 from "@/assets/design/d17.png";
import gd18 from "@/assets/design/d18.jpg";
import gd19 from "@/assets/design/d19.png";
import gd20 from "@/assets/design/d20.png";
import gd21 from "@/assets/design/d21.jpg";

// 3D Modeling assets
import tdCouch from "@/assets/3d/couch.png";
import tdCone from "@/assets/3d/cone.png";
import tdUntitled from "@/assets/3d/Untitled.png";
import tdZ from "@/assets/3d/z.png";
import tdZZ from "@/assets/3d/zz.png";
import tdZZZ from "@/assets/3d/zzz.png";
import tdUrArts from "@/assets/urarts3d.png";
import tdUrArts1 from "@/assets/urarts3d1.png";
import td3D from "@/assets/3d.png";
import td3Ds from "@/assets/3ds.png";
import tdDrip from "@/assets/Dripping.png";
import tdDrip1 from "@/assets/Dripping1.png";
import tdDrip2 from "@/assets/Dripping2.png";
import tdDrip3 from "@/assets/Dripping3.png";

const GRAPHIC_DESIGN_SOURCES = [
  { src: gd1, alt: "Graphic Design Project 1" },
  { src: gd2, alt: "Graphic Design Project 2" },
  { src: gd4, alt: "Graphic Design Project 4" },
  { src: gd5, alt: "Graphic Design Project 5" },
  { src: gd6, alt: "Graphic Design Project 6" },
  { src: gd7, alt: "Graphic Design Project 7" },
  { src: gd8, alt: "Graphic Design Project 8" },
  { src: gd9, alt: "Graphic Design Project 9" },
  { src: gd10, alt: "Graphic Design Project 10" },
  { src: gd11, alt: "Graphic Design Project 11" },
  { src: gd12, alt: "Graphic Design Project 12" },
  { src: gd13, alt: "Graphic Design Project 13" },
  { src: gd14, alt: "Graphic Design Project 14" },
  { src: gd15, alt: "Graphic Design Project 15" },
  { src: gd16, alt: "Graphic Design Project 16" },
  { src: gd17, alt: "Graphic Design Project 17" },
  { src: gd18, alt: "Graphic Design Project 18" },
  { src: gd19, alt: "Graphic Design Project 19" },
  { src: gd20, alt: "Graphic Design Project 20" },
  { src: gd21, alt: "Graphic Design Project 21" },
];

const MODELING_3D_SOURCES = [
  { src: tdCouch, alt: "3D Product Render - Modern Couch" },
  { src: tdCone, alt: "3D Geometry & Light Study" },
  { src: tdUntitled, alt: "3D Scene Modeling" },
  { src: tdZ, alt: "3D Visual Artwork 1" },
  { src: tdZZ, alt: "3D Visual Artwork 2" },
  { src: tdZZZ, alt: "3D Visual Artwork 3" },
  { src: tdUrArts, alt: "UR ARTs 3D Identity" },
  { src: tdUrArts1, alt: "UR ARTs 3D Typography" },
  { src: td3D, alt: "3D Product Render" },
  { src: td3Ds, alt: "3D Concept Design" },
  { src: tdDrip, alt: "3D Fluid Simulation 1" },
  { src: tdDrip1, alt: "3D Fluid Simulation 2" },
  { src: tdDrip2, alt: "3D Material Simulation" },
  { src: tdDrip3, alt: "3D Motion Concept" },
];

/**
 * ServiceMosaicGallery adapts the runtime aspect-ratio measurement
 * pattern from Projects_example.tsx to render a dynamic Mosaic gallery
 * for Graphic Design and 3D Modeling services.
 */
export default function ServiceMosaicGallery({ slug }) {
  const sources = useMemo(() => {
    const s = (slug || "").toLowerCase();
    if (s.includes("3d")) {
      return MODELING_3D_SOURCES;
    }
    return GRAPHIC_DESIGN_SOURCES;
  }, [slug]);

  const [images, setImages] = useState([]);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      sources.map(
        ({ src, alt }) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () =>
              resolve({ src, alt, width: img.naturalWidth || 800, height: img.naturalHeight || 800 });
            img.onerror = () => resolve({ src, alt, width: 800, height: 800 });
            img.src = src;
          }),
      ),
    ).then((loaded) => {
      if (!cancelled) setImages(loaded);
    });

    return () => {
      cancelled = true;
    };
  }, [sources]);

  if (images.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground animate-pulse">
        Loading gallery...
      </div>
    );
  }

  return (
    <div className="Gallery">
      <Mosaic images={images} />
    </div>
  );
}
