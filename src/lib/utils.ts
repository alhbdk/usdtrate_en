import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { AppData, Platform, Product } from "./types";

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export function formatRate(rate: number) { return `${rate.toFixed(rate % 1 ? 2 : 0)}%`; }
export function formatDate(value: string) { return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(value)); }
export function getPlatform(platforms: AppData["platforms"], id: string) { return platforms.find((platform) => platform.id === id); }
export function getCoin(coins: AppData["coins"], id: string) { return coins.find((coin) => coin.id === id); }
export function productLink(product: Product, platforms: Platform[]) { return product.affiliateUrl || getPlatform(platforms, product.platformId)?.affiliateUrl || getPlatform(platforms, product.platformId)?.websiteUrl || product.sourceUrl; }
