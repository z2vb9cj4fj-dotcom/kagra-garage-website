import FadeIn from "@/components/FadeIn";
import VehicleCard from "@/components/VehicleCard";
import Button from "@/components/Button";
import InventoryUnavailableNotice from "@/components/InventoryUnavailableNotice";
import { getFeaturedVehicles } from "@/lib/api/inventory";

export default async function LatestStockSection() {
  const { vehicles, unavailable } = await getFeaturedVehicles(3);

  return (
    <section className="py-20 md:py-28 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-en text-2xl md:text-3xl tracking-[0.2em] text-[#C9A227]">
                LATEST STOCK
              </h2>
              <p className="text-white/50 mt-2">最新在庫</p>
            </div>
            <Button href="/inventory" variant="outline" className="hidden sm:inline-flex">
              すべて見る
            </Button>
          </div>
        </FadeIn>

        {unavailable && <InventoryUnavailableNotice />}

        {vehicles.length === 0 ? (
          <p className="text-center text-white/40 py-8">
            {unavailable
              ? "現在在庫情報を取得できません。"
              : "現在販売中の車両はありません。"}
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle, i) => (
              <FadeIn key={vehicle.id} delay={i * 100}>
                <VehicleCard vehicle={vehicle} />
              </FadeIn>
            ))}
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Button href="/inventory" variant="outline">
            すべて見る
          </Button>
        </div>
      </div>
    </section>
  );
}
