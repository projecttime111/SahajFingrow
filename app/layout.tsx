import type { Metadata, Viewport } from "next";
// Self-hosted fonts (no request to Google at build or run time)
import "@fontsource/sora/latin-400.css";
import "@fontsource/sora/latin-600.css";
import "@fontsource/sora/latin-700.css";
import "@fontsource/sora/latin-800.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/manrope/latin-800.css";
import "@fontsource/noto-sans-devanagari/devanagari-400.css";
import "@fontsource/noto-sans-devanagari/devanagari-500.css";
import "@fontsource/noto-sans-devanagari/devanagari-600.css";
import "@fontsource/noto-sans-devanagari/devanagari-700.css";
import "@fontsource/noto-sans-devanagari/devanagari-800.css";
import { LanguageProvider } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Sahaj FinGrow | AI consultancy & solutions for Indian businesses",
    template: "%s | Sahaj FinGrow",
  },
  description:
    "Sahaj FinGrow helps Indian businesses use AI where it pays: consultancy, custom AI solutions, and Sahaj Lens, the AI layer for Tally and your ERP.",
  keywords: ["AI consultancy Pune", "AI solutions India", "Tally automation", "Tally AI", "bank reconciliation AI", "ERP analytics", "Sahaj Lens", "Sahaj FinGrow"],
  openGraph: {
    type: "website",
    siteName: "Sahaj FinGrow",
    title: "Sahaj FinGrow | Growth, made easy",
    description: "AI consultancy and solutions for Indian businesses, and Sahaj Lens for Tally and ERP.",
    url: SITE.url,
    locale: "en_IN",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#FAFBF8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Sahaj FinGrow",
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phoneRaw,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Wakad, Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  areaServed: "IN",
  knowsLanguage: ["en", "hi"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
