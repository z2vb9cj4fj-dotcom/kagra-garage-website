"use client";

import { useState } from "react";
import VehicleFavoriteButton from "@/components/VehicleFavoriteButton";
import { copyInquiryText } from "@/lib/inquiry";
import { getLineUrl } from "@/lib/site";
import { isSoldVehicle, type Vehicle } from "@/types/vehicle";

interface VehicleDetailActionsProps {
  vehicle: Vehicle;
}

export default function VehicleDetailActions({ vehicle }: VehicleDetailActionsProps) {
  const [copied, setCopied] = useState(false);
  const sold = isSoldVehicle(vehicle);
  const lineUrl = getLineUrl();

  async function handleLineClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const success = await copyInquiryText(vehicle);
    if (success) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 4000);
    }
    window.open(lineUrl, "_blank", "noopener,noreferrer");
  }

  if (sold) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-white/60 bg-[#111111] border border-white/10 px-4 py-3">
          この車両は販売済みです。
        </p>
        <VehicleFavoriteButton vehicleId={vehicle.id} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {copied && (
        <p className="text-sm text-[#06C755] bg-[#06C755]/10 border border-[#06C755]/30 px-4 py-3">
          問い合わせ内容をコピーしました
        </p>
      )}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleLineClick}
          className="inline-flex items-center justify-center px-8 py-3 font-en font-semibold text-sm tracking-wider uppercase bg-[#06C755] text-white hover:bg-[#05a847] btn-hover rounded-sm w-full sm:w-auto"
        >
          LINEで問い合わせ
        </a>
        <VehicleFavoriteButton vehicleId={vehicle.id} />
      </div>
      {vehicle.yahooUrl && (
        <a
          href={vehicle.yahooUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-3 font-en font-semibold text-sm tracking-wider uppercase border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A] transition-colors rounded-sm w-full sm:w-auto"
        >
          ヤフオクを見る
        </a>
      )}
    </div>
  );
}
