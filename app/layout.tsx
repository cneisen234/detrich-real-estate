import type { Metadata, Viewport } from "next";
import { Caveat, Nunito_Sans, Zilla_Slab } from "next/font/google";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import SvgDefs from "@/components/SvgDefs";
import { detrich } from "@/lib/detrich";
import "./globals.css";

// Display + headings: a printed slab, like the lettering on their sign (Chris, 2026-11-28).
const zilla = Zilla_Slab({ variable: "--font-zilla", subsets: ["latin"], weight: ["600", "700"] });
// Shared body font.
const nunitoSans = Nunito_Sans({ variable: "--font-nunito-sans", subsets: ["latin"], weight: ["400", "600", "700", "800"] });
// Hand-lettered accent, used once or twice a page.
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  metadataBase: new URL(detrich.siteUrl),
  title: { default: `${detrich.name} | Mio, Michigan`, template: `%s · ${detrich.name}` },
  description: "Homes, cabins, land and businesses for sale around Mio, Michigan, from the Detrich Real Estate office on Morenci Avenue.",
  // Short name for home-screen shortcuts and new-tab tiles.
  applicationName: detrich.name,
  appleWebApp: { title: detrich.name },
  openGraph: { siteName: detrich.name, type: "website", locale: "en_US" },
  // Phone numbers and addresses are already links where they should be.
  formatDetection: { email: false, address: false, telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#191510", // ink, the header and footer color
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${zilla.variable} ${nunitoSans.variable} ${caveat.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SvgDefs />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
