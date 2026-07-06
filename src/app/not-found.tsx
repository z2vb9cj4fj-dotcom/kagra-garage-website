import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-20 md:pt-24 min-h-[60vh] flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="font-en text-6xl font-bold text-[#C9A227] mb-4">404</h1>
        <p className="text-white/50 mb-8">ページが見つかりませんでした</p>
        <Link
          href="/"
          className="font-en text-sm tracking-wider text-[#C9A227] hover:underline"
        >
          HOME に戻る
        </Link>
      </div>
    </div>
  );
}
