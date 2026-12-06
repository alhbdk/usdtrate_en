import type { MetadataRoute } from "next";
import { getAppData } from "@/lib/data";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { const data = await getAppData(); const base = "https://cryptosavings.io"; return [{ url: base }, { url: `${base}/platforms` }, { url: `${base}/about` }, { url: `${base}/privacy` }, { url: `${base}/disclaimer` }, ...data.coins.flatMap((coin) => [{ url: `${base}/calculator/${coin.id}` }, { url: `${base}/compare/${coin.id}` }]), ...data.platforms.map((platform) => ({ url: `${base}/platforms/${platform.slug}` }))]; }
