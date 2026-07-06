import { getKagraApiBase } from "@/lib/api/adapter";

const DEFAULT_TIMEOUT_MS = 8_000;

export function isApiConfigured(): boolean {
  const base = getKagraApiBase();
  return Boolean(base && base.trim());
}

/** Skip localhost API on Vercel production (not reachable from the edge). */
export function isApiReachableInRuntime(): boolean {
  const base = getKagraApiBase();
  if (!base) {
    return false;
  }
  if (process.env.VERCEL === "1") {
    try {
      const { hostname } = new URL(base);
      if (hostname === "localhost" || hostname === "127.0.0.1") {
        return false;
      }
    } catch {
      return false;
    }
  }
  return true;
}

export async function fetchFromKagraApi<T>(
  path: string,
  options?: { timeoutMs?: number }
): Promise<T | null> {
  console.log("API_BASE =", getKagraApiBase());
  console.log("REACHABLE =", isApiReachableInRuntime());
  console.log("CHECK_REACHABLE");
  if (!isApiReachableInRuntime()) {
    return null;
  }

  const baseUrl = getKagraApiBase();
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
