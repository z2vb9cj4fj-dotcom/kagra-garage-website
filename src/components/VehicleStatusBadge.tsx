import { getSoldDisplayLabel, isNegotiatingVehicle, isSoldVehicle, type Vehicle } from "@/types/vehicle";

interface VehicleStatusBadgeProps {
  vehicle: Vehicle;
}

export default function VehicleStatusBadge({ vehicle }: VehicleStatusBadgeProps) {
  if (isSoldVehicle(vehicle)) {
    return (
      <span className="text-xs font-semibold tracking-wider bg-red-600 text-white px-2 py-1">
        {getSoldDisplayLabel(vehicle)}
      </span>
    );
  }
  if (isNegotiatingVehicle(vehicle)) {
    return (
      <span className="text-xs font-semibold tracking-wider bg-orange-500 text-[#0A0A0A] px-2 py-1">
        商談中
      </span>
    );
  }
  return null;
}
