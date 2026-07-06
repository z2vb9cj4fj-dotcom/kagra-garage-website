export interface Vehicle {
  id: string;
  managementNumber: string;
  manufacturer: string;
  model: string;
  grade: string;
  year: number;
  mileage: number;
  displacement: number;
  color: string;
  price: number;
  totalPrice: number;
  cost: number;
  grossProfit: number;
  thumbnail: string;
  mainImage: string;
  images: string[];
  description: string;
  maintenance: string;
  condition: string;
  custom: string;
  tags: string[];
  status: string;
  statusLabel: string;
  isSold: boolean;
  soldLabel: string;
  inspection: string;
  recommended: boolean;
  yahooUrl: string;
  createdAt: string;
}

export interface ApiVehicle {
  id: number;
  management_number: string;
  manufacturer: string;
  model: string;
  grade: string;
  year: number;
  mileage: number;
  displacement: number;
  color: string;
  price: number;
  total_price: number;
  cost: number;
  gross_profit: number;
  thumbnail: string;
  main_image: string;
  images: string[];
  description: string;
  maintenance: string;
  condition: string;
  custom: string;
  tags: string[];
  status: string;
  status_label?: string;
  is_sold?: boolean;
  sold_label?: string;
  inspection: string;
  recommended: boolean;
  yahoo_url: string;
  created_at: string;
}

export function isSoldVehicle(
  vehicle: Pick<Vehicle, "isSold" | "status" | "soldLabel">
): boolean {
  return Boolean(
    vehicle.isSold ||
      vehicle.status === "sold" ||
      vehicle.soldLabel === "SOLD OUT"
  );
}

export function isNegotiatingVehicle(vehicle: Pick<Vehicle, "status" | "statusLabel">): boolean {
  return vehicle.status === "reserved" || vehicle.statusLabel === "商談中";
}

export function getSoldDisplayLabel(vehicle: Pick<Vehicle, "soldLabel">): string {
  return vehicle.soldLabel || "SOLD OUT";
}
