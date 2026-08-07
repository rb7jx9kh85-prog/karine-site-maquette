import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import { values } from "@/lib/content";

export default function PhilosophyTeaser() {
  return (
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
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/images/creations/louis-foret-animaux-2ans.jpg"
                alt="Gâteau forêt et animaux"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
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

          <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {values.map(({ word }, i) => (
              <li
                key={word}
                className="border-t border-chocolat/15 pt-3 transition-colors duration-300 hover:border-framboise"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="text-sm font-medium text-chocolat/80">
                  {word}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <ButtonLink href="/histoire" variant="outline">
              Découvrir son histoire
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
