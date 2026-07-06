import type { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  phone: "090-1736-1090",
  email: "kagradarage@gmail.com",
  instagram:
    "https://www.instagram.com/kagra_garage?igsh=MTk3N2Z1bGN1NG53NQ%3D%3D&utm_source=qr",
  yahooAuction:
    "https://auctions.yahoo.co.jp/seller/85tyLgHrUxMqYSHVA7rvqpYxGX6sL?user_type=c",
};

export function formatPrice(price: number | null | undefined): string {
  if (price == null || price <= 0) {
    return "ASK";
  }
  return `¥${price.toLocaleString("ja-JP")}`;
}

export function formatMileage(mileage: number | null | undefined): string {
  if (mileage == null || mileage <= 0) {
    return "確認中";
  }
  return `${mileage.toLocaleString("ja-JP")} km`;
}

export function formatYear(year: number | null | undefined): string {
  if (year == null || year <= 0) {
    return "不明";
  }
  return `${year}年`;
}

export function formatManagementNumber(value: string | null | undefined): string {
  const text = String(value ?? "").trim();
  return text || "—";
}
