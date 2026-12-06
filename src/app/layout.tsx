import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
const siteUrl = "https://cryptosavings.io";
export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: { default: "Crypto Savings Calculator - Compare USDT, USDC & BTC Rates", template: "%s | Crypto Savings" }, description: "Compare crypto savings rates and estimate potential USDT, USDC, BTC, ETH and SOL returns with a free APR and APY calculator.", keywords: ["crypto savings calculator", "stablecoin yield", "crypto savings rates", "APY calculator", "APR calculator"], openGraph: { title: "Crypto Savings Calculator - Compare USDT, USDC & BTC Rates", description: "Compare crypto savings rates and estimate potential returns with a free calculator.", url: siteUrl, siteName: "Crypto Savings", type: "website", images: [{ url: "/opengraph-image.svg" }] }, robots: { index: true, follow: true } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header />{children}<Footer /></body></html>; }
