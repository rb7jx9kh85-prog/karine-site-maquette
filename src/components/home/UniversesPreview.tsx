import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { universes } from "@/lib/creations";

export default function UniversesPreview() {
  return (
    <section className="bg-creme-dark/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="Sans limites"
          title="Une création pour chaque univers"
          intro="Du monde féerique aux circuits automobiles, en passant par le gaming ou l'élégance pure — aucun thème n'est trop éloigné."
          className="mb-12 sm:mb-16"
        />

        {/* The first tile takes a 2×2 block; the remaining eight fill the rest
            of the 4×3 grid exactly. */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:[grid-auto-rows:180px]">
          {universes.map((universe, i) => (
            <Reveal
              key={universe.slug}
              direction="zoom"
              delay={Math.min(i, 6) * 80}
              className={`${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""} relative aspect-square overflow-hidden rounded-2xl sm:aspect-auto sm:h-full`}
            >
              <div className="group relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src={universe.cover.src}
                  alt={universe.cover.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 25vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolat/75 via-chocolat/0 to-transparent" />
                <span className="absolute bottom-3 left-4 font-serif text-lg text-creme transition-transform duration-500 group-hover:-translate-y-1 sm:text-xl">
                  {universe.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-10">
          <ButtonLink href="/univers" variant="outline">
            Explorer les {universes.length} univers
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
