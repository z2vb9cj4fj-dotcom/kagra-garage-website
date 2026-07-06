import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import InventoryGrid from "@/components/InventoryGrid";
import InventoryUnavailableNotice from "@/components/InventoryUnavailableNotice";
import { getAvailableVehicles } from "@/lib/api/inventory";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "在庫車両｜KAGRA GARAGE",
  description:
    "KAGRA GARAGEの在庫車両一覧。旧車・絶版車・中古バイクを販売しています。",
  openGraph: {
    title: "在庫車両｜KAGRA GARAGE",
    description: "KAGRA GARAGEの在庫車両一覧。",
  },
};

export default async function InventoryPage() {
  const { vehicles, unavailable } = await getAvailableVehicles();

  return (
    <div className="pt-20 md:pt-24">
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-12">
              <h1 className="font-en text-3xl md:text-4xl tracking-[0.2em] text-[#C9A227]">
                INVENTORY
              </h1>
              <p className="text-white/50 mt-2">在庫車両一覧</p>
            </div>
          </FadeIn>

          {unavailable && <InventoryUnavailableNotice />}

          {vehicles.length === 0 ? (
            <p className="text-center text-white/40 py-12">
              {unavailable
                ? "現在在庫情報を取得できません。"
                : "現在販売中の車両はありません。"}
            </p>
          ) : (
            <InventoryGrid vehicles={vehicles} />
          )}
        </div>
      </section>
    </div>
  );
}
