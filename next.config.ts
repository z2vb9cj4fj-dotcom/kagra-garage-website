import type { NextConfig } from "next";
import path from "path";

function buildRemotePatterns() {
  const patterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [];
  const apiUrls = [
    process.env.NEXT_PUBLIC_KAGRA_API_URL,
    process.env.KAGRA_SYSTEM_API_URL,
    process.env.NEXT_PUBLIC_KAGRA_IMAGE_HOST,
  ].filter(Boolean) as string[];

  for (const apiUrl of apiUrls) {
    try {
      const parsed = new URL(apiUrl.startsWith("http") ? apiUrl : `https://${apiUrl}`);
      patterns.push({
        protocol: parsed.protocol.replace(":", "") as "http" | "https",
        hostname: parsed.hostname,
        port: parsed.port || undefined,
        pathname: "/uploads/**",
      });
    } catch {
      // ignore invalid URL
    }
  }

  if (patterns.length === 0) {
    patterns.push(
      {
        protocol: "http",
        hostname: "localhost",
        port: "8502",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8502",
        pathname: "/uploads/**",
      }
    );
  }

  return patterns;
}

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(process.cwd()),
  images: {
    remotePatterns: buildRemotePatterns(),
  },
};

export default nextConfig;
