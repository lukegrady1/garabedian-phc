import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/schema";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";

// Self-hosted variable fonts (latin subset, OFL-licensed, from Fontsource).
// Avoids fetching Google Fonts at build time, which fails intermittently.
const archivoNarrow = localFont({
  src: "./fonts/archivo-narrow-variable.woff2",
  variable: "--font-archivo-narrow",
  weight: "400 700",
  display: "swap",
});

const outfit = localFont({
  src: "./fonts/outfit-variable.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.primaryDomain),
  title: {
    default: `${siteConfig.businessName} | Worcester & Central MA`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description: `${siteConfig.trade} for ${siteConfig.serviceArea}. Family-owned since ${siteConfig.founded}. ${siteConfig.license}. 24/7 emergency service. Call ${siteConfig.phone}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoNarrow.variable} ${outfit.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <JsonLd data={siteGraph()} />
        <ScrollToTop />
        <Header />
        <main className="flex-1 mt-[72px]">{children}</main>
        <Footer />
        <SiteAnalytics />
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}
