import Link from "next/link";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "line";
  external?: boolean;
  className?: string;
}

export default function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-8 py-3 font-en font-semibold text-sm tracking-wider uppercase btn-hover rounded-sm";

  const variants = {
    primary: "bg-[#C9A227] text-[#0A0A0A] hover:bg-[#e8c547]",
    outline:
      "border-2 border-[#C9A227] text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A]",
    line: "bg-[#06C755] text-white hover:bg-[#05a847]",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
