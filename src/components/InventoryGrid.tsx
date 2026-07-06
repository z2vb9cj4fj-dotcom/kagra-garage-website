"use client";

import { useState } from "react";
import type { Vehicle } from "@/types/vehicle";
import { isSoldVehicle } from "@/types/vehicle";
import FadeIn from "@/components/FadeIn";
import VehicleCard from "@/components/VehicleCard";
import InventorySearch from "@/components/InventorySearch";

interface InventoryGridProps {
  vehicles: Vehicle[];
  /** 販売実績ページ用 — お気に入りボタンを非表示 */
  historyMode?: boolean;
}

export default function InventoryGrid({
  vehicles,
  historyMode = false,
}: InventoryGridProps) {
  const source = historyMode
    ? vehicles.filter((vehicle) => isSoldVehicle(vehicle))
    : vehicles.filter((vehicle) => !isSoldVehicle(vehicle));
  const [filtered, setFiltered] = useState(source);

  return (
    <>
      <div className="mb-8">
        <InventorySearch vehicles={source} onFilter={setFiltered} />
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-white/40 py-12">該当する車両がありません。</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((vehicle, i) => (
            <FadeIn key={vehicle.id} delay={i * 80}>
              <VehicleCard vehicle={vehicle} hideFavorite={historyMode} />
            </FadeIn>
          ))}
        </div>
      )}
    </>
  );
}
