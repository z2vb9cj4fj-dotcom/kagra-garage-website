import type { ApiVehicle, Vehicle } from "@/types/vehicle";

const PLACEHOLDER = "/images/placeholder-bike.jpg";

export function getKagraApiBase(): string {
  const base =
    process.env.NEXT_PUBLIC_KAGRA_API_URL ??
    process.env.KAGRA_SYSTEM_API_URL ??
    "http://localhost:8502";
  return base.replace(/\/$/, "");
}

export function resolveMediaUrl(path: string | null | undefined): string {
  const cleaned = String(path ?? "").trim();
  if (!cleaned) {
    return PLACEHOLDER;
  }
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return cleaned;
  }
  const base = getKagraApiBase();
  const normalized = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  return `${base}${normalized}`;
}

export function resolveVehicleImage(
  vehicle: Pick<Vehicle, "mainImage" | "thumbnail" | "images">
): string {
  const candidates = [vehicle.mainImage, vehicle.thumbnail, vehicle.images[0]];
  for (const src of candidates) {
    if (src && src !== PLACEHOLDER) {
      return src;
    }
  }
  return PLACEHOLDER;
}

export function mapApiVehicle(raw: ApiVehicle): Vehicle {
  const images = (raw.images ?? [])
    .map((path) => resolveMediaUrl(path))
    .filter((url) => url && url !== PLACEHOLDER);

  const mainImage = resolveMediaUrl(raw.main_image || raw.thumbnail || raw.images?.[0] || "");
  const thumbnail = resolveMediaUrl(raw.thumbnail || raw.main_image || raw.images?.[0] || "");

  const uniqueImages = Array.from(
    new Set(
      [mainImage, thumbnail, ...images].filter((url) => url && url !== PLACEHOLDER)
    )
  );

  const price = Number(raw.price ?? 0);
  const totalPrice = Number(raw.total_price ?? 0) || price;
  const isSold = Boolean(raw.is_sold ?? raw.status === "sold");

  return {
    id: String(raw.id),
    managementNumber: raw.management_number ?? "",
    manufacturer: raw.manufacturer ?? "",
    model: raw.model ?? "",
    grade: raw.grade ?? "",
    year: Number(raw.year ?? 0),
    mileage: Number(raw.mileage ?? 0),
    displacement: Number(raw.displacement ?? 0),
    color: raw.color ?? "",
    price,
    totalPrice,
    cost: Number(raw.cost ?? 0),
    grossProfit: Number(raw.gross_profit ?? 0),
    thumbnail,
    mainImage,
    images: uniqueImages.length > 0 ? uniqueImages : [PLACEHOLDER],
    description: raw.description ?? "",
    maintenance: raw.maintenance ?? "",
    condition: raw.condition ?? "",
    custom: raw.custom ?? "",
    tags: Array.isArray(raw.tags) ? raw.tags.filter(Boolean) : [],
    status: raw.status ?? "in_stock",
    statusLabel: raw.status_label ?? raw.status ?? "販売中",
    isSold,
    soldLabel: raw.sold_label ?? (isSold ? "SOLD OUT" : ""),
    inspection: raw.inspection ?? "",
    recommended: Boolean(raw.recommended),
    yahooUrl: raw.yahoo_url ?? "",
    createdAt: raw.created_at ?? "",
  };
}
