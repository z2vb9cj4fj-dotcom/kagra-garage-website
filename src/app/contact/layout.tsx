import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ｜KAGRA GARAGE",
  description:
    "KAGRA GARAGEへのお問い合わせ。旧車・絶版車の販売・買取に関するご質問はこちらから。",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
