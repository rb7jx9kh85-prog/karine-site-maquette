import Hero from "@/components/home/Hero";
import FeaturedCreations from "@/components/home/FeaturedCreations";
import PhilosophyTeaser from "@/components/home/PhilosophyTeaser";
import ServicesPreview from "@/components/home/ServicesPreview";
import ProcessPreview from "@/components/home/ProcessPreview";
import UniversesPreview from "@/components/home/UniversesPreview";
import UniverseMarquee from "@/components/sections/UniverseMarquee";
import TrustBand from "@/components/sections/TrustBand";
import ContactCta from "@/components/sections/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <UniverseMarquee />
      <FeaturedCreations />
      <PhilosophyTeaser />
      <ServicesPreview />
      <UniversesPreview />
      <ProcessPreview />
      <TrustBand />
      <ContactCta />
    </>
  );
}
