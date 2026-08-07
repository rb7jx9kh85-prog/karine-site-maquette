import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Universes from "@/components/Universes";
import Trust from "@/components/Trust";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Karine Kayser",
  description:
    "Cake designer artisanale à Monthey, en Valais. Gâteaux personnalisés, biscuits et créations sucrées sur mesure.",
  telephone: "+41793210592",
  email: "gillioz_karine@yahoo.de",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chemin d'Arche 19B",
    postalCode: "1870",
    addressLocality: "Monthey",
    addressRegion: "Valais",
    addressCountry: "CH",
  },
  areaServed: "Valais",
  founder: {
    "@type": "Person",
    name: "Karine Kayser",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Portfolio />
        <Philosophy />
        <Services />
        <HowItWorks />
        <About />
        <Universes />
        <Trust />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
