import type { Metadata } from "next";
import Image from "next/image";
import ContactCta from "@/components/sections/ContactCta";
import TrustBand from "@/components/sections/TrustBand";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Prestations",
  description:
    "Gâteaux personnalisés, biscuits décorés et créations événementielles sur mesure, réalisés à la main par Karine Kayser à Monthey.",
  alternates: { canonical: "/prestations" },
};

const occasions = [
  "Anniversaires enfants",
  "Anniversaires adultes",
  "Baptêmes",
  "Gender reveals",
  "Fêtes de famille",
  "Départs & réussites",
  "Demandes spéciales",
];

export default function PrestationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Prestations"
        title="Ce que Karine imagine pour vous"
        intro="Trois façons de travailler ensemble, une seule règle : la création part de vous. Le thème, les couleurs, l'occasion — tout se décide avec vous avant que le premier décor ne soit modelé."
      >
        <ButtonLink href="/commander">Voir comment commander</ButtonLink>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-16 sm:gap-24">
          {services.map((service, i) => {
            const reversed = i % 2 === 1;
            return (
              <section
                key={service.slug}
                id={service.slug}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <Reveal
                  direction={reversed ? "right" : "left"}
                  className={`lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-[0_28px_60px_-30px_rgba(74,31,15,0.45)]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 40vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                    />
                  </div>
                </Reveal>

                <Reveal
                  direction={reversed ? "left" : "right"}
                  delay={120}
                  className={`lg:col-span-7 ${reversed ? "lg:order-1" : ""}`}
                >
                  <span className="font-serif text-4xl text-or">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-medium text-chocolat sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-chocolat/70 sm:text-lg">
                    {service.text}
                  </p>

                  <ul className="mt-7 flex flex-col gap-3">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex gap-3 border-t border-chocolat/10 pt-3 text-sm leading-relaxed text-chocolat/70"
                      >
                        <span
                          aria-hidden
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-framboise"
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </section>
            );
          })}
        </div>
      </div>

      <section className="bg-creme-dark/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="Les occasions"
            title="Pour tous les moments qui comptent"
            intro="Cette liste n'est pas fermée : si votre événement n'y figure pas, il a toute sa place."
            className="mb-10 sm:mb-14"
          />
          <ul className="flex flex-wrap gap-3">
            {occasions.map((occasion, i) => (
              <Reveal as="li" key={occasion} direction="zoom" delay={i * 60}>
                <span className="inline-block rounded-full border border-chocolat/15 bg-white/60 px-5 py-2.5 text-sm font-medium text-chocolat/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-framboise hover:text-framboise">
                  {occasion}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <TrustBand />

      <ContactCta
        eyebrow="Prêt à commencer ?"
        title="Dites-nous pour quelle occasion"
        text="Une date, un prénom, un thème : c'est déjà assez pour que Karine commence à imaginer quelque chose."
      />
    </>
  );
}
