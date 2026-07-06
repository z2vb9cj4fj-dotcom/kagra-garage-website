import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import ContactButtons from "@/components/ContactButtons";
import Button from "@/components/Button";
import { getLineUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "バイク高価買取｜KAGRA GARAGE",
  description:
    "旧車・絶版車・カスタム車の高価買取。不動車OK、書類なし相談可。全国対応・LINE査定受付中。",
};

const buybackFeatures = [
  { label: "不動車OK", description: "エンジンがかからない車両もご相談ください" },
  { label: "書類なし相談可", description: "書類が揃っていない場合もまずはご連絡を" },
  { label: "カスタム車歓迎", description: "カスタム内容に関わらず査定いたします" },
  { label: "旧車歓迎", description: "昭和の名車から絶版車まで幅広く対応" },
];

export default function BuybackPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="py-20 md:py-32 bg-[#111111] border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FadeIn>
            <h1 className="font-en text-4xl md:text-6xl font-bold tracking-[0.1em] text-gold-gradient mb-6">
              バイク高価買取
            </h1>
            <p className="text-lg text-white/60 leading-relaxed mb-10">
              旧車・絶版車・カスタム車を高価買取。
              <br />
              まずはお気軽にご相談ください。
            </p>
            <Button href={getLineUrl()} variant="line" external className="text-base px-10 py-4">
              LINE査定
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {buybackFeatures.map((item, i) => (
              <FadeIn key={item.label} delay={i * 100}>
                <div className="text-center p-8 border border-[#C9A227]/20 bg-[#111111] card-hover">
                  <h3 className="font-en text-lg tracking-wider text-[#C9A227] mb-3">
                    {item.label}
                  </h3>
                  <p className="text-white/50 text-sm">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 md:py-28 bg-[#111111] border-t border-white/5">
        <FadeIn>
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-en text-2xl md:text-3xl tracking-[0.2em] text-white mb-4">
              CONTACT US
            </h2>
            <p className="text-white/50 mb-10">
              お電話・メール・LINEからお問い合わせいただけます。
            </p>
            <ContactButtons />
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
