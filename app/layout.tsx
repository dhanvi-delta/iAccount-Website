import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { DeltaIQProvider } from "@/components/layout/deltaiq-launcher";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { site } from "@/content/site";
import { organizationLd, softwareLd } from "@/lib/seo";
import "./globals.css";

// "optional" keeps the first paint stable: no late re-render of the headline when the font arrives.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "optional" });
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
    default: "GroNiq | Accounts + AI: GST accounting software with AI built in",
    template: "%s | GroNiq",
  },
  description: site.description,
  applicationName: "GroNiq",
  keywords: [
    "accounting software India",
    "GST accounting software",
    "AI accounting software",
    "GSTR-2B reconciliation",
    "accounting software for manufacturers",
    "Delta Infosoft",
    "GroNiq",
    "GroNiq AI",
  ],
  openGraph: {
    type: "website",
    siteName: "GroNiq",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b7d89",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      // Browser extensions (Grammarly, translators, dark-mode tools) add attributes to <html>/<body>
      // before React loads. This hides only those attribute differences on these two elements.
      suppressHydrationWarning
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${mono.variable}`}
    >
      <body suppressHydrationWarning className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-brand-600 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <DeltaIQProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <MobileActionBar />
        </DeltaIQProvider>
        <JsonLd data={[organizationLd, softwareLd]} />
      </body>
    </html>
  );
}
