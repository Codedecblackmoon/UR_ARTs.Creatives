"use client";

import { useMemo } from "react";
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

const toMosaicItems = (list) =>
  list.map(({ asset, alt }) => ({
    src: asset,
    width: asset.width || 800,
    height: asset.height || 800,
    alt,
  }));

const GRAPHIC_DESIGN_SOURCES = toMosaicItems([
  { asset: gd1, alt: "Graphic Design Project 1" },
  { asset: gd2, alt: "Graphic Design Project 2" },
  { asset: gd4, alt: "Graphic Design Project 4" },
  { asset: gd5, alt: "Graphic Design Project 5" },
  { asset: gd6, alt: "Graphic Design Project 6" },
  { asset: gd7, alt: "Graphic Design Project 7" },
  { asset: gd8, alt: "Graphic Design Project 8" },
  { asset: gd9, alt: "Graphic Design Project 9" },
  { asset: gd10, alt: "Graphic Design Project 10" },
  { asset: gd11, alt: "Graphic Design Project 11" },
  { asset: gd12, alt: "Graphic Design Project 12" },
  { asset: gd13, alt: "Graphic Design Project 13" },
  { asset: gd14, alt: "Graphic Design Project 14" },
  { asset: gd15, alt: "Graphic Design Project 15" },
  { asset: gd16, alt: "Graphic Design Project 16" },
  { asset: gd17, alt: "Graphic Design Project 17" },
  { asset: gd18, alt: "Graphic Design Project 18" },
  { asset: gd19, alt: "Graphic Design Project 19" },
  { asset: gd20, alt: "Graphic Design Project 20" },
  { asset: gd21, alt: "Graphic Design Project 21" },
]);

const MODELING_3D_SOURCES = toMosaicItems([
  { asset: tdCouch, alt: "3D Product Render - Modern Couch" },
  { asset: tdCone, alt: "3D Geometry & Light Study" },
  { asset: tdUntitled, alt: "3D Scene Modeling" },
  { asset: tdZ, alt: "3D Visual Artwork 1" },
  { asset: tdZZ, alt: "3D Visual Artwork 2" },
  { asset: tdZZZ, alt: "3D Visual Artwork 3" },
  { asset: tdUrArts, alt: "UR ARTs 3D Identity" },
  { asset: tdUrArts1, alt: "UR ARTs 3D Typography" },
  { asset: td3D, alt: "3D Product Render" },
  { asset: td3Ds, alt: "3D Concept Design" },
  { asset: tdDrip, alt: "3D Fluid Simulation 1" },
  { asset: tdDrip1, alt: "3D Fluid Simulation 2" },
  { asset: tdDrip2, alt: "3D Material Simulation" },
  { asset: tdDrip3, alt: "3D Motion Concept" },
]);

/**
 * ServiceMosaicGallery renders a dynamic Mosaic gallery
 * for Graphic Design and 3D Modeling services.
 */
export default function ServiceMosaicGallery({ slug }) {
  const images = useMemo(() => {
    const s = (slug || "").toLowerCase();
    if (s.includes("3d")) {
      return MODELING_3D_SOURCES;
    }
    return GRAPHIC_DESIGN_SOURCES;
  }, [slug]);

  return (
    <div className="Gallery">
      <Mosaic images={images} />
    </div>
  );
}
