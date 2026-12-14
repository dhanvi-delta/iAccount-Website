import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Urbanist } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { DeltaIQProvider } from "@/components/layout/deltaiq-launcher";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { TopBar } from "@/components/layout/top-bar";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { site } from "@/content/site";
import { organizationLd, softwareLd } from "@/lib/seo";
import "./globals.css";

// "optional" keeps the first paint stable: no late re-render of the headline when the font arrives.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional" });
// Geometric display face, close to the letters of the Delta iAccount wordmark.
const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "optional",
  weight: ["600", "700", "800"],
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
  weight: ["500", "600"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Delta iAccount + AI | GST Accounting Software with an AI Assistant",
    template: "%s | Delta iAccount + AI",
  },
  description: site.description,
  applicationName: "iAccount",
  keywords: [
    "accounting software India",
    "GST accounting software",
    "AI accounting software",
    "GSTR-2B reconciliation",
    "accounting software for manufacturers",
    "Delta Infosoft",
    "iAccount",
    "DeltaIQ",
  ],
  openGraph: {
    type: "website",
    siteName: "Delta iAccount",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1aabab",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${urbanist.variable} ${mono.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-brand-600 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <DeltaIQProvider>
          <TopBar />
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </DeltaIQProvider>
        <JsonLd data={[organizationLd, softwareLd]} />
      </body>
    </html>
  );
}
