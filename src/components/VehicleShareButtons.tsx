"use client";

import { siteConfig } from "@/lib/data";

interface VehicleShareButtonsProps {
  pageUrl: string;
  title: string;
}

export default function VehicleShareButtons({
  pageUrl,
  title,
}: VehicleShareButtonsProps) {
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: "Instagram",
      href: siteConfig.instagram,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "LINE",
      href: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`,
    },
  ];

  return (
    <div className="mt-16 pt-10 border-t border-white/5">
      <h2 className="font-en text-sm tracking-wider text-[#C9A227] mb-4">SHARE</h2>
      <div className="flex flex-wrap gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-w-[88px] px-5 py-2.5 text-sm font-en tracking-wider border border-white/10 text-white/70 hover:border-[#C9A227]/50 hover:text-[#C9A227] transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}
