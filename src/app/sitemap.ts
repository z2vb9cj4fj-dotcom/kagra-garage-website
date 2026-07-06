import type { MetadataRoute } from "next";
import { getAllPublicVehicleIds } from "@/lib/api/inventory";
import { getSiteUrl, staticRoutes } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/" || path === "/inventory" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.8,
  }));

  let vehicleEntries: MetadataRoute.Sitemap = [];
  try {
    const ids = await getAllPublicVehicleIds();
    vehicleEntries = ids.map((id) => ({
      url: `${siteUrl}/inventory/${id}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch {
    vehicleEntries = [];
  }

  return [...staticEntries, ...vehicleEntries];
}
