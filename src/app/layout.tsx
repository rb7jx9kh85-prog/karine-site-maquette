import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import { organizationJsonLd, site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Cake Designer à ${site.address.city}, ${site.address.region}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "cake designer Monthey",
    "gâteau personnalisé Monthey",
    "cake design Valais",
    "gâteau anniversaire Valais",
    "gâteau personnalisé Valais",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | Cake Designer à ${site.address.city}, ${site.address.region}`,
    description: site.tagline,
    url: site.url,
    siteName: site.name,
    locale: "fr_CH",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${jakarta.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-creme text-chocolat">
        {/* Scroll reveals are driven by JavaScript; without it, show
            everything rather than leaving the page blank. */}
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; filter: none !important; }`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
