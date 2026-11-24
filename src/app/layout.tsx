import type { Metadata } from "next";
import { Archivo_Narrow, Outfit } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/schema";
import "./globals.css";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  variable: "--font-archivo-narrow",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "700"],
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
      </body>
    </html>
  );
}
