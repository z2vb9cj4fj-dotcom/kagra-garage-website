import Link from "next/link";
import Logo from "./Logo";
import { siteConfig } from "@/lib/data";
import { getLineUrl } from "@/lib/site";
import { navLinks } from "@/lib/navigation";
export default function Footer() {  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo */}
          <div>
            <Logo size="lg" showSubtitle />
            <p className="mt-4 text-white/50 text-sm leading-relaxed">
              旧車・絶版車を中心に
              <br />
              販売・買取を行っています。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-en text-sm tracking-wider text-[#C9A227] mb-4">
              LINKS
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#C9A227] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SNS */}
          <div>
            <h3 className="font-en text-sm tracking-wider text-[#C9A227] mb-4">
              SNS
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#C9A227] transition-colors text-sm"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.yahooAuction}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#C9A227] transition-colors text-sm"
                >
                  ヤフオク
                </a>
              </li>
              <li>
                <a
                  href={getLineUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-[#C9A227] transition-colors text-sm"
                >
                  LINE
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-white/30 text-xs font-en tracking-wider">
            © 2026 KAGRA GARAGE
          </p>
        </div>
      </div>
    </footer>
  );
}
