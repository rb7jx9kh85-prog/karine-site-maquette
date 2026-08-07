import type { Metadata } from "next";
import Image from "next/image";
import ContactCta from "@/components/sections/ContactCta";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { values } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Histoire",
  description:
    "L'histoire de Karine Kayser, cake designer à Monthey en Valais depuis 2015 : une passion devenue savoir-faire artisanal.",
  alternates: { canonical: "/histoire" },
};

export default function HistoirePage() {
  return (
    <>
      <PageHeader
        eyebrow="L'artisane"
        title="Derrière chaque création, Karine."
        intro={`Installée à ${site.address.city}, en ${site.address.region}, Karine pratique le cake design depuis ${site.since}. Ce qui a commencé comme une passion s'est transformé en un véritable savoir-faire artisanal.`}
      >
        <ButtonLink href="/creations">Voir ses créations</ButtonLink>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="order-2 lg:order-1 lg:col-span-6">
            <p className="font-script text-2xl leading-none text-framboise">
              Le parcours
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-balance text-chocolat sm:text-4xl">
              D&apos;une passion à un métier
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-chocolat/70">
              <p>
                Tout commence en {site.since}, par envie de faire soi-même
                plutôt que d&apos;acheter. Les premiers essais deviennent des
                demandes, les demandes deviennent des commandes, et la patience
                nécessaire au modelage se transforme peu à peu en précision.
              </p>
              <p>
                Chaque pièce est faite maison, pensée dans les moindres détails —
                qu&apos;il s&apos;agisse d&apos;un univers féerique, d&apos;un
                clin d&apos;œil humoristique ou d&apos;une création tout en
                élégance. Toujours avec la même envie : faire de votre événement
                un moment inoubliable.
              </p>
              <p>
                Aujourd&apos;hui, l&apos;atelier de {site.address.city} voit
                passer des anniversaires d&apos;enfants, des dix-huit ans, des
                baptêmes et des fêtes de famille. Autant d&apos;occasions
                différentes, une seule constante : rien n&apos;est fait deux
                fois de la même manière.
              </p>
            </div>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <dt className="text-xs tracking-wide text-chocolat/55 uppercase">
                  Début de l&apos;aventure
                </dt>
                <dd className="font-serif text-2xl text-chocolat">
                  {site.since}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-chocolat/55 uppercase">
                  Ancrage valaisan
                </dt>
                <dd className="font-serif text-2xl text-chocolat">
                  {site.address.city}
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-wide text-chocolat/55 uppercase">
                  Fait main
                </dt>
                <dd className="font-serif text-2xl text-chocolat">100%</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal
            direction="right"
            delay={120}
            className="order-1 lg:order-2 lg:col-span-6"
          >
            <div className="relative">
              <div className="group relative aspect-[5/6] w-full overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(74,31,15,0.35)]">
                <Image
                  src="/images/creations/genesis-feerique-7ans.jpg"
                  alt="Création féerique artisanale de Karine Kayser"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute -right-4 -bottom-6 animate-float rounded-2xl bg-rose/90 px-5 py-4 shadow-lg backdrop-blur sm:-right-8">
                <p className="font-script text-xl leading-none text-chocolat">
                  fait avec le cœur
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-creme-dark/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="lg:col-span-5">
            <div className="relative grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/creations/laure-coeur-noir-blanc.jpg"
                  alt="Gâteau cœur noir et blanc élégant"
                  fill
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl">
                <Image
                  src="/images/creations/louis-foret-animaux-2ans.jpg"
                  alt="Gâteau forêt et animaux"
                  fill
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120} className="lg:col-span-7">
            <p className="font-script text-2xl leading-none text-framboise">
              La philosophie
            </p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl font-medium text-balance text-chocolat sm:text-4xl">
              Votre idée. Son savoir-faire. Une création unique.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-chocolat/70 sm:text-lg">
              Chaque gâteau imaginé par Karine part d&apos;une chose simple : un
              thème, une passion, une couleur, un événement ou une personne. De
              cette étincelle naît une pièce entièrement pensée pour vous —
              façonnée à la main, avec minutie et une bonne dose de créativité.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
        <SectionHeading
          eyebrow="Ses repères"
          title="Ce qui guide chaque création"
          className="mb-12 sm:mb-16"
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <Reveal key={value.word} delay={i * 110}>
              <div className="group h-full rounded-2xl border border-chocolat/10 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-framboise/40 hover:shadow-xl hover:shadow-framboise/10">
                <span className="font-serif text-3xl text-or transition-colors duration-300 group-hover:text-framboise">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-xl font-medium text-chocolat">
                  {value.word}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-chocolat/65">
                  {value.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCta
        eyebrow="Envie de la rencontrer ?"
        title="Racontez-lui votre projet"
        text="L'atelier est à Monthey, et Karine répond volontiers aux questions, même quand le projet n'est encore qu'une vague idée."
      />
    </>
  );
}
