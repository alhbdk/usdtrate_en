import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"), title: { default: "Yieldwise — Crypto Savings Calculator", template: "%s | Yieldwise" }, description: "Estimate and compare potential crypto savings returns across platforms.", keywords: ["crypto savings calculator", "APY calculator", "APR calculator", "crypto yield"], openGraph: { title: "Yieldwise — Crypto Savings Calculator", description: "Estimate and compare potential crypto savings returns.", type: "website" }, robots: { index: true, follow: true } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header />{children}<Footer /></body></html>; }
