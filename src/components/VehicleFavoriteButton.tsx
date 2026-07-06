"use client";

import { useEffect, useState } from "react";
import { isFavorite, toggleFavorite } from "@/lib/favorites";

interface VehicleFavoriteButtonProps {
  vehicleId: string;
}

export default function VehicleFavoriteButton({ vehicleId }: VehicleFavoriteButtonProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isFavorite(vehicleId));
  }, [vehicleId]);

  return (
    <button
      type="button"
      onClick={() => setActive(toggleFavorite(vehicleId))}
      className="inline-flex items-center justify-center px-8 py-3 font-en font-semibold text-sm tracking-wider bg-[#111111] border-2 border-white/20 text-white hover:border-[#C9A227]/50 hover:text-[#C9A227] transition-colors rounded-sm"
    >
      {active ? "♥ お気に入り済み" : "♡ 車両をお気に入り"}
    </button>
  );
}
