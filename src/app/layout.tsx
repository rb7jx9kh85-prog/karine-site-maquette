import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Caveat } from "next/font/google";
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
  metadataBase: new URL("https://karine-kayser.ch"),
  title: "Karine Kayser | Cake Designer à Monthey, Valais",
  description:
    "Gâteaux personnalisés, biscuits et créations sucrées artisanales à Monthey. Découvrez l'univers de Karine Kayser, cake designer en Valais.",
  keywords: [
    "cake designer Monthey",
    "gâteau personnalisé Monthey",
    "cake design Valais",
    "gâteau anniversaire Valais",
    "gâteau personnalisé Valais",
  ],
  openGraph: {
    title: "Karine Kayser | Cake Designer à Monthey, Valais",
    description:
      "Des créations uniques pour des moments qui le sont tout autant. Gâteaux personnalisés, biscuits et créations sucrées artisanales à Monthey.",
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
      <body className="min-h-full flex flex-col bg-creme text-chocolat">
        {children}
      </body>
    </html>
  );
}
