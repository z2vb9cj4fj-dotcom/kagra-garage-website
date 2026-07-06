import Image from "next/image";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import LatestStockSection from "@/components/LatestStockSection";
import { getLineUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
    title: "販売",
    description: "人気旧車を販売",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 0v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "高価買取",
    description: "全国対応",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
      </svg>
    ),
    title: "オークション代行",
    description: "JBA等業者オークションにも対応",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        <Image
          src="/images/hero-z1.jpg"
          alt="Kawasaki Z1"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="font-en text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.08em] sm:tracking-[0.15em] text-white mb-4">
            KAGRA GARAGE
          </h1>
          <p className="font-en text-lg md:text-xl tracking-[0.3em] text-white/80 mb-6">
            Vintage Motorcycle
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> </span>
            Sales &amp; Purchase
          </p>
          <p className="text-base md:text-lg text-white/60 mb-10 leading-relaxed">
            旧車・希少車を中心に
            <br className="sm:hidden" />
            販売・買取を行っています。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/inventory">在庫を見る</Button>
            <Button href={getLineUrl()} variant="line" external>
              LINEで問い合わせ
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-en text-2xl md:text-3xl tracking-[0.2em] text-center text-[#C9A227] mb-16">
              OUR SERVICES
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <FadeIn key={feature.title} delay={i * 150}>
                <div className="text-center p-8 border border-white/5 bg-[#111111] card-hover">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-[#C9A227]/30 text-[#C9A227] mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="font-en text-xl tracking-wider text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/50 text-sm">{feature.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Inventory */}
      <LatestStockSection />

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#111111] border-t border-white/5">
        <FadeIn>
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-en text-2xl md:text-4xl tracking-[0.15em] text-white mb-6">
              SELL YOUR BIKE
            </h2>
            <p className="text-white/50 mb-8 leading-relaxed">
              不動車OK・書類なし相談可・カスタム車歓迎
              <br />
              旧車・絶版車の高価買取を行っています。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/buyback">買取について</Button>
              <Button href={getLineUrl()} variant="line" external>
                LINE査定
              </Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
