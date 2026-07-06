import type { Vehicle } from "@/types/vehicle";
import { getSoldDisplayLabel, isSoldVehicle } from "@/types/vehicle";
import Image from "next/image";
import Link from "next/link";
import { resolveVehicleImage } from "@/lib/api/adapter";
import { IMAGE_BLUR_DATA_URL, isLocalDevImage } from "@/lib/image-placeholder";
import FavoriteButton from "@/components/FavoriteButton";
import VehicleStatusBadge from "@/components/VehicleStatusBadge";
import {
  formatManagementNumber,
  formatMileage,
  formatPrice,
  formatYear,
} from "@/lib/data";

interface VehicleCardProps {
  vehicle: Vehicle;
  hideFavorite?: boolean;
}

export default function VehicleCard({ vehicle, hideFavorite = false }: VehicleCardProps) {
  const imageSrc = resolveVehicleImage(vehicle);
  const sold = isSoldVehicle(vehicle);
  const soldLabel = getSoldDisplayLabel(vehicle);

  return (
    <div className="relative group">
      <Link
        href={`/inventory/${vehicle.id}`}
        className="block bg-[#111111] border border-white/5 overflow-hidden card-hover"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={imageSrc}
            alt={`${vehicle.manufacturer} ${vehicle.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_DATA_URL}
            unoptimized={isLocalDevImage(imageSrc)}
          />
          {sold && (
            <div className="absolute inset-0 bg-black/55 flex items-center justify-center pointer-events-none z-10">
              <span className="font-en text-2xl md:text-3xl font-bold text-white tracking-[0.25em]">
                {soldLabel}
              </span>
            </div>
          )}
          <div className="absolute top-3 left-3 flex gap-2 flex-wrap z-20">
            <span className="font-en text-xs text-[#C9A227] tracking-wider bg-[#0A0A0A]/80 px-2 py-1">
              {vehicle.manufacturer}
            </span>
            {vehicle.recommended && !sold && (
              <span className="text-xs bg-[#C9A227] text-[#0A0A0A] px-2 py-1 font-semibold">
                おすすめ
              </span>
            )}
            <VehicleStatusBadge vehicle={vehicle} />
          </div>
          <div className="absolute top-3 right-3 z-20">
            {!hideFavorite && <FavoriteButton vehicleId={vehicle.id} />}
          </div>
        </div>

        <div className="p-5">
          <h3 className="font-en text-lg font-semibold text-white group-hover:text-[#C9A227] transition-colors">
            {vehicle.model}
          </h3>
          <p className="text-xs text-white/40 mt-1">
            {formatManagementNumber(vehicle.managementNumber)}
          </p>
          {vehicle.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {vehicle.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] tracking-wide border border-white/10 text-white/50 px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-white/50">
            <div>
              <span className="text-white/30 text-xs">年式</span>
              <p>{formatYear(vehicle.year)}</p>
            </div>
            <div>
              <span className="text-white/30 text-xs">走行距離</span>
              <p>{formatMileage(vehicle.mileage)}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            {sold ? (
              <p className="font-en text-xl font-bold text-red-500 tracking-wider">{soldLabel}</p>
            ) : (
              <p className="font-en text-xl font-bold text-[#C9A227]">
                {formatPrice(vehicle.price)}
              </p>
            )}
            <span className="text-xs font-en tracking-wider text-white/40 group-hover:text-[#C9A227] transition-colors border border-white/10 group-hover:border-[#C9A227]/50 px-3 py-1">
              詳細 →
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
