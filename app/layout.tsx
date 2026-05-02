import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "plut0x - The Exchange That Protects Market Makers",
  description:
    "Solana's first exchange built around structural fairness. Tighter spreads, deeper books, better execution -- powered by the Maker Protection Engine.",
  keywords: [
    "Solana",
    "DEX",
    "exchange",
    "market maker",
    "orderbook",
    "DeFi",
    "maker protection",
    "onchain trading",
  ],
  openGraph: {
    title: "plut0x - The Exchange That Protects Market Makers",
    description:
      "Solana's first exchange built around structural fairness and real liquidity.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "plut0x - The Exchange That Protects Market Makers",
    description:
      "Solana's first exchange built around structural fairness and real liquidity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <body
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: "#000",
          color: "#f0f0f5",
        }}
      >
        {children}
      </body>
    </html>
  );
}
