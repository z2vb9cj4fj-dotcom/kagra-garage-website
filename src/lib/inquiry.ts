import {
  formatManagementNumber,
  formatMileage,
  formatPrice,
  formatYear,
} from "@/lib/data";
import type { Vehicle } from "@/types/vehicle";

export function buildInquiryText(vehicle: Vehicle): string {
  return [
    "KAGRA GARAGE",
    "",
    "車両について問い合わせします。",
    "",
    `メーカー：${vehicle.manufacturer || "—"}`,
    `車種：${vehicle.model || "—"}`,
    `年式：${formatYear(vehicle.year)}`,
    `走行距離：${formatMileage(vehicle.mileage)}`,
    `管理番号：${formatManagementNumber(vehicle.managementNumber)}`,
    `価格：${formatPrice(vehicle.price)}`,
    "",
    "よろしくお願いします。",
  ].join("\n");
}

export async function copyInquiryText(vehicle: Vehicle): Promise<boolean> {
  const text = buildInquiryText(vehicle);
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }
}
