import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import InventoryGrid from "@/components/InventoryGrid";
import InventoryUnavailableNotice from "@/components/InventoryUnavailableNotice";
import { getSoldVehicles } from "@/lib/api/inventory";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "販売実績｜KAGRA GARAGE",
  description: "KAGRA GARAGEの販売実績一覧。旧車・中古バイクの販売履歴をご覧いただけます。",
  openGraph: {
    title: "販売実績｜KAGRA GARAGE",
    description: "KAGRA GARAGEの販売実績一覧。",
  },
};

export default async function HistoryPage() {
  const { vehicles, unavailable } = await getSoldVehicles();

  return (
    <div className="pt-20 md:pt-24">
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-12">
              <h1 className="font-en text-3xl md:text-4xl tracking-[0.2em] text-[#C9A227]">
                HISTORY
              </h1>
              <p className="text-white/50 mt-2">販売実績</p>
            </div>
          </FadeIn>

          {unavailable && <InventoryUnavailableNotice />}

          {vehicles.length === 0 ? (
            <p className="text-center text-white/40 py-12">
              {unavailable
                ? "現在販売実績を取得できません。"
                : "販売実績はまだありません。"}
            </p>
          ) : (
            <InventoryGrid vehicles={vehicles} historyMode />
          )}
        </div>
      </section>
    </div>
  );
}
