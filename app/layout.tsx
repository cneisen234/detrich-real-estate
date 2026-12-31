import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Caveat, Nunito_Sans, Zilla_Slab } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteWide } from "@/components/site-wide";
import { SvgDefs } from "@/components/svg-defs";
import { business } from "@/lib/detrich-real-estate";
import "./globals.css";

const zilla = Zilla_Slab({ variable: "--font-zilla", subsets: ["latin"], weight: ["600", "700"] });
const nunitoSans = Nunito_Sans({ variable: "--font-nunito-sans", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: "700" });

/** Made again once a day, so the footer's year is right on January 1. Next reads only a plain number here. */
export const revalidate = 86400;

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: `${business.name} | Mio, Michigan`, template: `%s | ${business.name}` },
  description: business.description,
  applicationName: business.name,
  appleWebApp: { title: business.name },
  openGraph: { siteName: business.name, type: "website", locale: "en_US" },
  formatDetection: { telephone: false, email: false, address: false, date: false, url: false },
};

/** Their ink, as in globals.css. */
export const viewport: Viewport = { themeColor: "#191510" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${zilla.variable} ${nunitoSans.variable} ${caveat.variable}`}>
      <body>
        <SvgDefs />
        <Header />
        {children}
        <Footer />
        <SiteWide />
      </body>
    </html>
  );
}
