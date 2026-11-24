import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import { Footer } from "@/components/site/footer";
import { JsonLd } from "@/components/site/json-ld";
import { Navbar } from "@/components/site/navbar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { organization, website } from "@/lib/jsonld";
import { pageMetadata, pages } from "@/lib/pages";
import { site } from "@/lib/site";

import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

// The defaults of every page: each page sets its own title, description, canonical URL and cards (see `lib/pages.ts`).
export const metadata: Metadata = {
  ...pageMetadata(pages.home),
  metadataBase: new URL(site.url),
  title: { default: pages.home.title, template: `%s · ${site.name}` },
  applicationName: site.name,
  generator: "Next.js",
  keywords: ["SIP softphone", "SIP client", "VoIP", "softphone for Mac", "softphone for Windows", "softphone for Linux", "softphone for Android", "softphone for iPhone", "Asterisk", "FreeSWITCH", "3CX", "Baresip"],
  authors: [{ name: site.company.name, url: site.company.url }],
  creator: site.company.name,
  publisher: site.company.name,
  category: "communication",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#0b0b0b", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" className={`dark ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd nodes={[organization, website]} />
        <TooltipProvider delayDuration={200}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </TooltipProvider>
      </body>
    </html>
  );
}
