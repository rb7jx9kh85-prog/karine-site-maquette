import type { Metadata } from "next";
import Image from "next/image";
import ContactCta from "@/components/sections/ContactCta";
import UniverseMarquee from "@/components/sections/UniverseMarquee";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import { universes } from "@/lib/creations";

export const metadata: Metadata = {
  title: "Univers",
  description:
    "Féerique, gaming, automobile, espace, animaux ou élégance : les univers explorés par Karine Kayser, cake designer à Monthey.",
  alternates: { canonical: "/univers" },
};

export default function UniversesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sans limites"
        title="Une création pour chaque univers"
        intro="Du monde féerique aux circuits automobiles, en passant par le gaming ou l'élégance pure — aucun thème n'est trop éloigné. Voici les univers déjà explorés, et il en reste."
      >
        <ButtonLink href="/contact">Proposer un nouvel univers</ButtonLink>
      </PageHeader>

      <UniverseMarquee />

      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-col gap-20 sm:gap-28">
          {universes.map((universe, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={universe.slug}
                id={universe.slug}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <Reveal
                  direction={reversed ? "right" : "left"}
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-[0_28px_60px_-30px_rgba(74,31,15,0.5)]">
                    <Image
                      src={universe.cover.src}
                      alt={universe.cover.alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 45vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-creme/90 px-3 py-1 text-xs font-medium tracking-wide text-chocolat uppercase backdrop-blur">
                      {universe.creations.length} création
                      {universe.creations.length > 1 ? "s" : ""}
                    </span>
                  </div>
                </Reveal>

                <Reveal
                  direction={reversed ? "left" : "right"}
                  delay={120}
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <p className="font-script text-2xl leading-none text-framboise">
                    Univers {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-medium text-chocolat sm:text-4xl">
                    {universe.name}
                  </h2>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-chocolat/70">
                    {universe.description}
                  </p>

                  <ul className="mt-7 flex flex-wrap gap-3">
                    {universe.creations.map((creation) => (
                      <li
                        key={creation.src}
                        className="relative h-20 w-20 overflow-hidden rounded-xl bg-chocolat/5 transition-transform duration-300 hover:-translate-y-1 sm:h-24 sm:w-24"
                      >
                        <Image
                          src={creation.src}
                          alt={creation.alt}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <ButtonLink href="/creations" variant="outline">
                      Voir dans le portfolio
                    </ButtonLink>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>

      <ContactCta
        eyebrow="Un thème qui n'est pas là ?"
        title="Karine adore les nouveaux défis"
        text="Si votre idée ne rentre dans aucun de ces univers, c'est plutôt bon signe. Racontez-la lui."
      />
    </>
  );
}
