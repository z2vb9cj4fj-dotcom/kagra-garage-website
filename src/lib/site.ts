/** Site-wide SEO and URL helpers for KAGRA GARAGE (v3.9). */

export const siteName = "KAGRA GARAGE";

export const defaultTitle = "KAGRA GARAGE｜旧車・中古バイク販売・買取";

export const defaultDescription =
  "KAGRA GARAGEは旧車・中古バイクを中心に販売・買取を行うバイクショップです。";

export const defaultKeywords = [
  "旧車",
  "絶版車",
  "中古バイク",
  "バイク販売",
  "バイク買取",
  "KAGRA GARAGE",
  "オークション代行",
];

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured) {
    return configured;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export function getLineUrl(): string {
  return process.env.NEXT_PUBLIC_LINE_URL || "https://lin.ee/qfnZC3o";
}

export function getOgImageUrl(): string {
  return `${getSiteUrl()}/images/hero-z1.jpg`;
}

export const staticRoutes = [
  "/",
  "/inventory",
  "/history",
  "/buyback",
  "/about",
  "/contact",
] as const;
