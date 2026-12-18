export const BRAND_KIT_PATH = "/brand/";
export const WORDMARK_SVG_PATH = "/brand/kit/zeyluna-wordmark.svg";

export const BRAND_LOGOS = [
  {
    name: "Logo",
    file: "/brand/kit/zeyluna-logo.png",
    preview: "/brand/kit/zeyluna-logo-preview.webp",
    format: "PNG · 1712 × 576",
  },
  {
    name: "Wordmark",
    file: WORDMARK_SVG_PATH,
    preview: WORDMARK_SVG_PATH,
    format: "SVG",
  },
  {
    name: "App icon",
    file: "/brand/kit/zeyluna-icon.png",
    preview: "/brand/kit/zeyluna-icon-preview.webp",
    format: "PNG · 1024 × 1024",
  },
] as const;

export const BRAND_COLORS = [
  { name: "Deep ink", hex: "#16283F" },
  { name: "Off-white", hex: "#F4F1E8" },
  { name: "Star blue", hex: "#2E6BFF" },
] as const;
