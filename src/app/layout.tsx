import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://24deligame.ru";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFBFC" },
    { media: "(prefers-color-scheme: dark)", color: "#FAFBFC" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "DELI GAME — PlayStation без риска",
  description:
    "Покупка игр для PS4 и PS5 в России. Два формата: в позиции и на свой аккаунт. Без VPN, без потери аккаунта, с поддержкой в Telegram.",
  openGraph: {
    title: "PlayStation без риска — DELI GAME",
    description:
      "Игры для PS4 и PS5 с гарантией доступа и живой поддержкой. Выбери формат, напиши в бот — получи игру.",
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "DELI GAME",
  },
  twitter: {
    card: "summary_large_image",
    title: "DELI GAME — PlayStation без риска",
    description:
      "Игры для PS4 и PS5 с гарантией доступа и живой поддержкой.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${geistMono.variable} ${fraunces.variable} antialiased`}
    >
      <body className="min-h-screen bg-[var(--color-bg-base)] text-[var(--color-ink-900)]">
        {children}
      </body>
    </html>
  );
}
