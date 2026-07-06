import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FadeIn from "@/components/FadeIn";
import VehicleDetailActions from "@/components/VehicleDetailActions";
import VehicleImageSlider from "@/components/VehicleImageSlider";
import VehicleShareButtons from "@/components/VehicleShareButtons";
import VehicleStatusBadge from "@/components/VehicleStatusBadge";
import {
  formatManagementNumber,
  formatMileage,
  formatPrice,
  formatYear,
} from "@/lib/data";
import { getVehicleById } from "@/lib/api/inventory";
import { getSiteUrl } from "@/lib/site";
import { getSoldDisplayLabel, isSoldVehicle } from "@/types/vehicle";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const vehicle = await getVehicleById(id);
  if (!vehicle) return { title: "車両が見つかりません" };

  const title = `${vehicle.manufacturer.toUpperCase()} ${vehicle.model}｜KAGRA GARAGE`;
  const description = "KAGRA GARAGEの在庫車両です。";
  const pageUrl = `${getSiteUrl()}/inventory/${vehicle.id}`;
  const image = vehicle.mainImage || undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "KAGRA GARAGE",
      type: "website",
      images: image ? [{ url: image, alt: `${vehicle.manufacturer} ${vehicle.model}` }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : [],
    },
  };
}

function DetailSection({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  if (!content.trim()) {
    return null;
  }
  return (
    <div className="mb-8">
      <h2 className="font-en text-sm tracking-wider text-[#C9A227] mb-3">{title}</h2>
      <p className="text-white/60 leading-relaxed whitespace-pre-line">{content}</p>
    </div>
  );
}

export default async function VehicleDetailPage({ params }: Props) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);
  if (!vehicle) notFound();

  const vehicleName = `${vehicle.manufacturer} ${vehicle.model}`;
  const pageUrl = `${getSiteUrl()}/inventory/${vehicle.id}`;
  const sold = isSoldVehicle(vehicle);
  const soldLabel = getSoldDisplayLabel(vehicle);

  return (
    <div className="pt-20 md:pt-24">
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link
              href="/inventory"
              className="inline-flex items-center text-sm text-white/40 hover:text-[#C9A227] transition-colors mb-8"
            >
              ← 在庫一覧に戻る
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <FadeIn>
              <VehicleImageSlider
                images={vehicle.images}
                alt={vehicleName}
                soldOut={sold}
                soldLabel={soldLabel}
              />
            </FadeIn>

            <FadeIn delay={150}>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <p className="font-en text-sm tracking-wider text-[#C9A227]">
                    {vehicle.manufacturer}
                  </p>
                  <VehicleStatusBadge vehicle={vehicle} />
                </div>
                <h1 className="font-en text-3xl md:text-4xl font-bold text-white mb-2">
                  {vehicle.model}
                </h1>
                <p className="text-sm text-white/40 mb-6">
                  管理番号: {formatManagementNumber(vehicle.managementNumber)}
                </p>

                {sold ? (
                  <p className="font-en text-4xl font-bold text-red-500 tracking-wider mb-8">
                    {soldLabel}
                  </p>
                ) : (
                  <div className="mb-8 space-y-2">
                    <div>
                      <p className="text-xs text-white/40 mb-1">車両価格</p>
                      <p className="font-en text-3xl font-bold text-[#C9A227]">
                        {formatPrice(vehicle.price)}
                      </p>
                    </div>
                    {vehicle.price > 0 && (
                      <div>
                        <p className="text-xs text-white/40 mb-1">支払総額</p>
                        <p className="font-en text-2xl font-semibold text-white">
                          {formatPrice(vehicle.totalPrice)}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {vehicle.tags.length > 0 && (
                  <div className="mb-8 flex flex-wrap gap-2">
                    {vehicle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs tracking-wide border border-[#C9A227]/30 text-[#C9A227] px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { label: "型式", value: vehicle.grade || "—" },
                    { label: "年式", value: formatYear(vehicle.year) },
                    { label: "走行距離", value: formatMileage(vehicle.mileage) },
                    { label: "排気量", value: `${vehicle.displacement}cc` },
                    { label: "車検", value: vehicle.inspection || "—" },
                    { label: "色", value: vehicle.color || "—" },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="bg-[#111111] border border-white/5 p-4"
                    >
                      <p className="text-xs text-white/30 mb-1">{spec.label}</p>
                      <p className="text-white">{spec.value}</p>
                    </div>
                  ))}
                </div>

                <DetailSection title="DESCRIPTION" content={vehicle.description} />
                <DetailSection title="MAINTENANCE" content={vehicle.maintenance} />
                <DetailSection title="CONDITION" content={vehicle.condition} />
                <DetailSection title="CUSTOM" content={vehicle.custom} />

                <div className="mt-10">
                  <VehicleDetailActions vehicle={vehicle} />
                </div>

                <VehicleShareButtons pageUrl={pageUrl} title={vehicleName} />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
