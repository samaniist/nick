import { Suspense } from "react";
import AnalyticsConsent from "@/components/analytics-consent";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { origin } from "@/lib/site";
import { StudioIdentity } from "./structured-data";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Nexlytic", template: "%s | Nexlytic" },
};

export function SiteDocument({ children, lang, studio = true }: {
  children: React.ReactNode;
  lang: "en" | "de" | "fr";
  studio?: boolean;
}) {
  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {studio && <StudioIdentity />}
        {studio && lang !== "fr" && <SiteHeader lang={lang} />}
        {children}
        {studio && lang !== "fr" && (
          <Suspense fallback={null}><AnalyticsConsent lang={lang} /></Suspense>
        )}
      </body>
    </html>
  );
}
