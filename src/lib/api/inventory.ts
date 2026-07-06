import type { ApiVehicle, Vehicle } from "@/types/vehicle";
import { isSoldVehicle } from "@/types/vehicle";
import { mapApiVehicle } from "@/lib/api/adapter";
import { fetchFromKagraApi } from "@/lib/api/client";

export type InventoryResult = {
  vehicles: Vehicle[];
  /** True when the KAGRA SYSTEM API could not be reached. */
  unavailable: boolean;
};

function unavailableResult(): InventoryResult {
  return {
    vehicles: [],
    unavailable: true,
  };
}

async function fetchVehiclesFromApi(path: string): Promise<Vehicle[] | null> {
  const payload = await fetchFromKagraApi<ApiVehicle[]>(path);
  if (!payload || !Array.isArray(payload)) {
    return null;
  }
  return payload.map(mapApiVehicle);
}

async function fetchVehicleFromApi(id: string): Promise<Vehicle | null> {
  const payload = await fetchFromKagraApi<ApiVehicle>(`/api/vehicles/${id}`);
  if (!payload) {
    return null;
  }
  return mapApiVehicle(payload);
}

export async function getInventory(): Promise<InventoryResult> {
  const vehicles = await fetchVehiclesFromApi("/api/vehicles");
  if (vehicles === null) {
    return unavailableResult();
  }
  return {
    vehicles: vehicles.filter((vehicle) => !isSoldVehicle(vehicle)),
    unavailable: false,
  };
}

export async function getAvailableVehicles(): Promise<InventoryResult> {
  return getInventory();
}

export async function getSoldVehicles(): Promise<InventoryResult> {
  const vehicles = await fetchVehiclesFromApi("/api/sold");
  if (vehicles === null) {
    return unavailableResult();
  }
  return { vehicles, unavailable: false };
}

export async function getFeaturedVehicles(limit = 3): Promise<InventoryResult> {
  const featured = await fetchVehiclesFromApi(
    `/api/vehicles?recommended=1&limit=${limit}`
  );
  if (featured !== null) {
    return { vehicles: featured, unavailable: false };
  }

  const all = await getInventory();
  if (!all.unavailable) {
    const recommended = all.vehicles.filter((vehicle) => vehicle.recommended);
    const rest = all.vehicles.filter((vehicle) => !vehicle.recommended);
    return {
      vehicles: [...recommended, ...rest].slice(0, limit),
      unavailable: false,
    };
  }

  return unavailableResult();
}

export async function getVehicleById(id: string): Promise<Vehicle | null> {
  return fetchVehicleFromApi(id);
}

/** Used by sitemap generation — returns empty array on API failure. */
export async function getAllPublicVehicleIds(): Promise<string[]> {
  const [available, sold] = await Promise.all([
    fetchVehiclesFromApi("/api/vehicles"),
    fetchVehiclesFromApi("/api/sold"),
  ]);
  const ids = new Set<string>();
  for (const list of [available, sold]) {
    if (list) {
      for (const vehicle of list) {
        ids.add(vehicle.id);
      }
    }
  }
  return Array.from(ids);
}
