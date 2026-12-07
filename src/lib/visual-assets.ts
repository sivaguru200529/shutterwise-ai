import fs from "node:fs";
import path from "node:path";
import {
  PHOTOGRAPHY_VISUAL_ASSETS,
  type PhotographyAssetMap,
  type ResolvedVisualAsset,
} from "@/data/photography/visual-assets";

const PHOTOGRAPHY_PUBLIC_DIR = path.join(process.cwd(), "public", "images", "photography");

/**
 * Resolves all declared photography learning visual assets against `public/images/photography/`.
 * Prefers the exact canonical filename first; if absent, checks any mapped slide fallback JPEG;
 * otherwise marks the asset as a conditional pending slot so components never emit broken <img> requests.
 */
export function resolvePhotographyAssets(): PhotographyAssetMap {
  let existingFiles = new Set<string>();
  try {
    if (fs.existsSync(PHOTOGRAPHY_PUBLIC_DIR)) {
      existingFiles = new Set(fs.readdirSync(PHOTOGRAPHY_PUBLIC_DIR));
    }
  } catch (err) {
    console.warn("[ShutterWise Assets] Unable to inspect public/images/photography:", err);
  }

  const resolvedMap: PhotographyAssetMap = {};

  for (const def of PHOTOGRAPHY_VISUAL_ASSETS) {
    let resolved: ResolvedVisualAsset;

    if (existingFiles.has(def.canonicalFilename)) {
      resolved = {
        ...def,
        available: true,
        resolvedSrc: `/images/photography/${def.canonicalFilename}`,
        resolvedFilename: def.canonicalFilename,
        sourceKind: "canonical",
      };
    } else if (def.fallbackSlideFilename && existingFiles.has(def.fallbackSlideFilename)) {
      resolved = {
        ...def,
        available: true,
        resolvedSrc: `/images/photography/${def.fallbackSlideFilename}`,
        resolvedFilename: def.fallbackSlideFilename,
        sourceKind: "mapped-slide",
      };
    } else {
      resolved = {
        ...def,
        available: false,
        resolvedSrc: null,
        resolvedFilename: def.canonicalFilename,
        sourceKind: "pending-slot",
      };
    }

    resolvedMap[def.id] = resolved;
  }

  return resolvedMap;
}
