import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="a-propos" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="order-2 lg:order-1 lg:col-span-6">
          <p className="font-script text-2xl leading-none text-framboise">
            L&apos;artisane
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-balance text-chocolat sm:text-4xl">
            Derrière chaque création, Karine.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-chocolat/70">
            <p>
              Installée à Monthey, en Valais, Karine pratique le cake design
              depuis 2015. Ce qui a commencé comme une passion s&apos;est
              transformé en un véritable savoir-faire artisanal, fait de
              patience, de précision et d&apos;un goût prononcé pour les
              créations qui sortent de l&apos;ordinaire.
            </p>
            <p>
              Chaque pièce est faite maison, pensée dans les moindres
              détails — qu&apos;il s&apos;agisse d&apos;un univers féerique,
              d&apos;un clin d&apos;œil humoristique ou d&apos;une création
              tout en élégance. Toujours avec la même envie : faire de votre
              événement un moment inoubliable.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <p className="font-serif text-2xl text-chocolat">2015</p>
              <p className="text-xs tracking-wide text-chocolat/55 uppercase">
                Début de l&apos;aventure
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl text-chocolat">Monthey</p>
              <p className="text-xs tracking-wide text-chocolat/55 uppercase">
                Ancrage valaisan
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl text-chocolat">100%</p>
              <p className="text-xs tracking-wide text-chocolat/55 uppercase">
                Fait main
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-25px_rgba(74,31,15,0.35)]">
              <Image
                src="/images/creations/genesis-feerique-7ans.jpg"
                alt="Création féerique artisanale de Karine Kayser"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-rose/90 px-5 py-4 shadow-lg backdrop-blur sm:-right-8">
              <p className="font-script text-xl leading-none text-chocolat">
                fait avec le cœur
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
