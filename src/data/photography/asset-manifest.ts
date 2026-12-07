export interface GenreAssetAttribution {
  localFilename: string;
  publicPath: string;
  genreSlug: string;
  genreTitle: string;
  originalUrl: string;
  sourcePlatform: "Unsplash" | "ShutterWise AI (Generated Original)";
  photographer: string;
  license: string;
  dateAccessed: string;
  width: number;
  height: number;
  altText: string;
}

export const GENRE_ASSET_MANIFEST: readonly GenreAssetAttribution[] = [
  {
    localFilename: "portrait-photography.jpg",
    publicPath: "/images/photography/genres/portrait-photography.jpg",
    genreSlug: "portrait-photography",
    genreTitle: "Portrait Photography",
    originalUrl: "N/A (Original generated asset saved locally)",
    sourcePlatform: "ShutterWise AI (Generated Original)",
    photographer: "ShutterWise AI Asset Pipeline",
    license: "Project Original Asset (Educational Use in ShutterWise AI)",
    dateAccessed: "2026-12-07",
    width: 1264,
    height: 848,
    altText:
      "Golden hour outdoor environmental portrait of a smiling adult positioned cleanly on the right Rule of Thirds intersection with warm backlight hair rim light and soft park bokeh.",
  },
  {
    localFilename: "landscape-photography.jpg",
    publicPath: "/images/photography/genres/landscape-photography.jpg",
    genreSlug: "landscape-photography",
    genreTitle: "Landscape Photography",
    originalUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=85&fm=jpg",
    sourcePlatform: "Unsplash",
    photographer: "Bailey Zindel",
    license: "Unsplash License (Free for commercial and non-commercial use)",
    dateAccessed: "2026-12-07",
    width: 1600,
    height: 1067,
    altText:
      "Sunlit alpine mountain peaks rising above a blanket of valley clouds beneath pastel dawn sky colors with crisp foreground rock ridges.",
  },
  {
    localFilename: "street-photography.jpg",
    publicPath: "/images/photography/genres/street-photography.jpg",
    genreSlug: "street-photography",
    genreTitle: "Street Photography",
    originalUrl: "N/A (Original generated asset saved locally)",
    sourcePlatform: "ShutterWise AI (Generated Original)",
    photographer: "ShutterWise AI Asset Pipeline",
    license: "Project Original Asset (Educational Use in ShutterWise AI)",
    dateAccessed: "2026-12-07",
    width: 1264,
    height: 848,
    altText:
      "Candid late-afternoon urban street photograph showing commuters walking across a crosswalk casting long diagonal shadows across textured asphalt in front of neighborhood storefronts.",
  },
  {
    localFilename: "wildlife-photography.jpg",
    publicPath: "/images/photography/genres/wildlife-photography.jpg",
    genreSlug: "wildlife-photography",
    genreTitle: "Wildlife Photography",
    originalUrl: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=1600&q=85&fm=jpg",
    sourcePlatform: "Unsplash",
    photographer: "Ray Hennessy",
    license: "Unsplash License (Free for commercial and non-commercial use)",
    dateAccessed: "2026-12-07",
    width: 1600,
    height: 1065,
    altText:
      "Wild red fox standing on a snowy ridge caught in warm golden side sunlight, razor-sharp at eye level against deep blue out-of-focus background.",
  },
  {
    localFilename: "macro-photography.jpg",
    publicPath: "/images/photography/genres/macro-photography.jpg",
    genreSlug: "macro-photography",
    genreTitle: "Macro Photography",
    originalUrl: "https://images.unsplash.com/photo-1522682964163-1d5d61da4602?w=1600&q=85&fm=jpg",
    sourcePlatform: "Unsplash",
    photographer: "Unsplash Contributor (photo-1522682964163-1d5d61da4602)",
    license: "Unsplash License (Free for commercial and non-commercial use)",
    dateAccessed: "2026-12-07",
    width: 1600,
    height: 1065,
    altText:
      "Extreme macro close-up photograph revealing hexagonal compound eye facets and fine sensory hairs on a yellow-jacket insect against a clean blue background.",
  },
  {
    localFilename: "architecture-photography.jpg",
    publicPath: "/images/photography/genres/architecture-photography.jpg",
    genreSlug: "architecture-photography",
    genreTitle: "Architecture Photography",
    originalUrl: "N/A (Original generated asset saved locally)",
    sourcePlatform: "ShutterWise AI (Generated Original)",
    photographer: "ShutterWise AI Asset Pipeline",
    license: "Project Original Asset (Educational Use in ShutterWise AI)",
    dateAccessed: "2026-12-07",
    width: 1264,
    height: 848,
    altText:
      "Symmetrical blue-hour architectural photograph of a modern glass-and-concrete museum atrium showing straight vertical mullions, stone walkway leading lines, and warm interior lighting reflected in still pools.",
  },
  {
    localFilename: "sports-photography.jpg",
    publicPath: "/images/photography/genres/sports-photography.jpg",
    genreSlug: "sports-photography",
    genreTitle: "Sports Photography",
    originalUrl: "N/A (Original generated asset saved locally)",
    sourcePlatform: "ShutterWise AI (Generated Original)",
    photographer: "ShutterWise AI Asset Pipeline",
    license: "Project Original Asset (Educational Use in ShutterWise AI)",
    dateAccessed: "2026-12-07",
    width: 1264,
    height: 848,
    altText:
      "High-speed telephoto sports photograph of a female track sprinter frozen tack-sharp mid-stride in sunlit arena with airborne track granules and creamy crowd bokeh.",
  },
  {
    localFilename: "food-photography.jpg",
    publicPath: "/images/photography/genres/food-photography.jpg",
    genreSlug: "food-photography",
    genreTitle: "Food Photography",
    originalUrl: "N/A (Original generated asset saved locally)",
    sourcePlatform: "ShutterWise AI (Generated Original)",
    photographer: "ShutterWise AI Asset Pipeline",
    license: "Project Original Asset (Educational Use in ShutterWise AI)",
    dateAccessed: "2026-12-07",
    width: 1264,
    height: 848,
    altText:
      "45-degree editorial food photograph of pan-roasted salmon with cherry tomatoes, asparagus, and charred lemon plated on dark matte slate with soft side window daylight and shallow focus.",
  },
] as const;

export function getGenreAssetBySlug(slug: string): GenreAssetAttribution | undefined {
  return GENRE_ASSET_MANIFEST.find((item) => item.genreSlug === slug);
}
