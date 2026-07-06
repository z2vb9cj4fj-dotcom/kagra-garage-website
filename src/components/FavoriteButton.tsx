"use client";

import { useEffect, useState } from "react";
import { isFavorite, toggleFavorite } from "@/lib/favorites";

interface FavoriteButtonProps {
  vehicleId: string;
  className?: string;
}

export default function FavoriteButton({ vehicleId, className = "" }: FavoriteButtonProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isFavorite(vehicleId));
  }, [vehicleId]);

  return (
    <button
      type="button"
      aria-label={active ? "お気に入りから削除" : "お気に入りに追加"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        setActive(toggleFavorite(vehicleId));
      }}
      className={`inline-flex items-center justify-center w-10 h-10 border border-white/10 bg-[#0A0A0A]/80 text-xl transition-colors hover:border-[#C9A227]/50 ${className}`}
    >
      <span className={active ? "text-red-400" : "text-white/40"}>{active ? "♥" : "♡"}</span>
    </button>
  );
}
