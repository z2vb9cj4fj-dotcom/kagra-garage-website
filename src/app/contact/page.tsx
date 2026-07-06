"use client";

import { useState, type FormEvent } from "react";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";
import { getLineUrl } from "@/lib/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: 将来API連携（KAGRA SYSTEM等）
    setSubmitted(true);
  }

  return (
    <div className="pt-20 md:pt-24">
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h1 className="font-en text-3xl md:text-4xl tracking-[0.2em] text-[#C9A227] mb-2">
              CONTACT
            </h1>
            <p className="text-white/50 mb-12">お問い合わせ</p>
          </FadeIn>

          {submitted ? (
            <FadeIn>
              <div className="text-center py-16 border border-[#C9A227]/30 bg-[#111111]">
                <p className="text-[#C9A227] text-lg mb-4">
                  お問い合わせありがとうございます。
                </p>
                <p className="text-white/50">
                  内容を確認の上、折り返しご連絡いたします。
                </p>
              </div>
            </FadeIn>
          ) : (
            <FadeIn delay={100}>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-white/50 mb-2">
                    お名前 <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-white focus:border-[#C9A227] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-white/50 mb-2">
                    メールアドレス <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-white focus:border-[#C9A227] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-white/50 mb-2">
                    電話番号
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-white focus:border-[#C9A227] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-white/50 mb-2">
                    お問い合わせ内容 <span className="text-[#C9A227]">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#111111] border border-white/10 px-4 py-3 text-white focus:border-[#C9A227] focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-3 font-en font-semibold text-sm tracking-wider uppercase bg-[#C9A227] text-[#0A0A0A] hover:bg-[#e8c547] btn-hover rounded-sm"
                >
                  送信
                </button>
              </form>
            </FadeIn>
          )}

          {/* LINE CTA */}
          <FadeIn delay={200}>
            <div className="mt-16 p-8 border border-[#06C755]/30 bg-[#111111] text-center">
              <p className="text-white/60 mb-4">
                お急ぎの方はLINEからお問い合わせください
              </p>
              <Button href={getLineUrl()} variant="line" external>
                LINEで問い合わせ
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
