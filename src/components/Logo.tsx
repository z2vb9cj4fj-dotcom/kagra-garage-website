import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export default function Logo({ size = "md", showSubtitle = false }: LogoProps) {
  const sizes = {
    sm: { main: "text-lg", sub: "text-[10px]" },
    md: { main: "text-xl", sub: "text-xs" },
    lg: { main: "text-3xl md:text-4xl", sub: "text-sm" },
  };

  return (
    <Link href="/" className="group">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 border-2 border-[#C9A227] flex items-center justify-center">
          <span className="font-en font-bold text-[#C9A227] text-sm">K</span>
        </div>
        <div>
          <p
            className={`font-en font-bold tracking-[0.2em] text-white group-hover:text-[#C9A227] transition-colors ${sizes[size].main}`}
          >
            KAGRA
          </p>
          {showSubtitle && (
            <p
              className={`font-en tracking-[0.3em] text-[#C9A227] ${sizes[size].sub}`}
            >
              GARAGE
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
