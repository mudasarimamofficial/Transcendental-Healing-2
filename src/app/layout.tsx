import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchemaMarkup } from "@/components/seo/SchemaMarkup";

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Transcendental Healing | Science & Soul",
  description: "A sanctuary for profound self-discovery and holistic recovery, blending clinical rigor with ancient wisdom.",
  keywords: ["holistic healing", "addiction recovery", "ayurveda", "breathwork", "somatic therapy", "spiritual guidance"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://transcendentalhealing.com'),
  openGraph: {
    title: "Transcendental Healing | Science & Soul",
    description: "A sanctuary for profound self-discovery and holistic recovery, blending clinical rigor with ancient wisdom.",
    url: "/",
    siteName: "Transcendental Healing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Transcendental Healing | Science & Soul",
    description: "A sanctuary for profound self-discovery and holistic recovery.",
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
      className={`${ebGaramond.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-on-background">
        <Navbar />
        <main className="flex-grow pt-[88px]">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        <SchemaMarkup />
      </body>
    </html>
  );
}
