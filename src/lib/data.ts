import localCoins from "../../config/coins.json";
import localPlatforms from "../../config/platforms.json";
import localProducts from "../../config/products.json";
import localSite from "../../config/site.json";
import type { AppData, Coin, Platform, Product, SiteConfig } from "./types";

export const R2_BASE = "https://pub-e66c12b9a927434a8e9c68fbc78042f3.r2.dev/exchangerate/siteconf";
async function remote<T>(name: string, fallback: T): Promise<T> {
  try { const response = await fetch(`${R2_BASE}/${name}.json`, { next: { revalidate: 300 } } as RequestInit & { next: { revalidate: number } }); if (!response.ok) throw new Error("R2 response failed"); return await response.json() as T; } catch { return fallback; }
}
export async function getAppData(): Promise<AppData> {
  const [coins, platforms, products, site, manifest] = await Promise.all([
    remote<{ coins: Coin[] }>("coins", localCoins as { coins: Coin[] }), remote<{ platforms: Platform[] }>("platforms", localPlatforms as { platforms: Platform[] }), remote<{ products: Product[] }>("products", localProducts as { products: Product[] }), remote<SiteConfig>("site", localSite as SiteConfig), remote<{ updatedAt: string }>("manifest", { updatedAt: localSite.updatedAt }),
  ]);
  return { coins: coins.coins.filter((item) => item.enabled).sort((a, b) => a.sortOrder - b.sortOrder), platforms: platforms.platforms.filter((item) => item.enabled), products: products.products, site, updatedAt: manifest.updatedAt };
}
