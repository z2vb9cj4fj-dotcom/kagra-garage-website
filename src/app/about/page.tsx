import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "事業紹介｜KAGRA GARAGE",
  description:
    "KAGRA GARAGEの事業紹介。旧車・絶版車の販売・買取、オークション代行、車両探しなど幅広く対応。",
};

const services = [
  {
    title: "販売",
    description:
      "業者オークションで仕入れた厳選車両を販売。旧車・絶版車を中心に、状態の良い一台をご提供します。",
  },
  {
    title: "買取",
    description:
      "旧車・カスタム車・不動車まで幅広く買取。全国対応で、出張査定も可能です。",
  },
  {
    title: "オークション代行",
    description:
      "JBA等の業者オークションへの出品・落札代行。プロの目線で最適な車両を仕入れます。",
  },
  {
    title: "車両探し",
    description:
      "お探しの車種・年式があれば、全国のネットワークを駆使してお探しします。",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* About */}
      <section className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h1 className="font-en text-3xl md:text-5xl tracking-[0.15em] text-[#C9A227] mb-8">
              ABOUT US
            </h1>
            <h2 className="text-2xl md:text-3xl text-white mb-8">
              KAGRA GARAGEとは
            </h2>
            <div className="space-y-6 text-white/60 leading-relaxed text-base md:text-lg">
              <p>
                旧車・絶版車を中心に販売・買取を行っています。
              </p>
              <p>
                業者オークション仕入れや厳選した車両のみ販売しております。
              </p>
              <p>
                安心してご相談ください。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28 bg-[#111111] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-en text-2xl md:text-3xl tracking-[0.2em] text-[#C9A227] text-center mb-16">
              SERVICES
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 100}>
                <div className="p-8 border border-white/5 card-hover">
                  <h3 className="font-en text-xl tracking-wider text-white mb-4 flex items-center gap-3">
                    <span className="w-2 h-2 bg-[#C9A227]" />
                    {service.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
