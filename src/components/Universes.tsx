import Image from "next/image";
import Reveal from "./Reveal";

const universes = [
  {
    src: "/images/creations/genesis-feerique-7ans.jpg",
    alt: "Univers féerique, maison champignon et fées",
    label: "Féerique",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/images/creations/isaac-minecraft-7ans.jpg",
    alt: "Univers gaming Minecraft",
    label: "Gaming",
    span: "",
  },
  {
    src: "/images/creations/harley-alex-30ans.jpg",
    alt: "Univers automobile et moto Harley-Davidson",
    label: "Automobile",
    span: "",
  },
  {
    src: "/images/creations/ariel-sirene-aria.jpg",
    alt: "Univers enfants, la petite sirène",
    label: "Enfants",
    span: "",
  },
  {
    src: "/images/creations/louis-foret-animaux-2ans.jpg",
    alt: "Univers animaux et forêt",
    label: "Animaux",
    span: "",
  },
  {
    src: "/images/creations/laure-coeur-noir-blanc.jpg",
    alt: "Univers élégant, cœur noir et blanc",
    label: "Élégant",
    span: "sm:col-span-2",
  },
];

export default function Universes() {
  return (
    <section className="bg-creme-dark/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mb-12 max-w-xl sm:mb-16">
          <p className="font-script text-2xl leading-none text-framboise">
            Sans limites
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-chocolat sm:text-4xl">
            Une création pour chaque univers
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-chocolat/65 sm:text-base">
            Du monde féerique aux circuits automobiles, en passant par le
            gaming ou l&apos;élégance pure — aucun thème n&apos;est trop
            éloigné.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:[grid-auto-rows:180px]">
          {universes.map((u, i) => (
            <Reveal
              key={u.label}
              delay={i * 90}
              className={`${u.span} relative aspect-square overflow-hidden rounded-2xl sm:aspect-auto`}
            >
              <div className="group relative h-full w-full">
                <Image
                  src={u.src}
                  alt={u.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolat/70 via-chocolat/0 to-transparent" />
                <span className="absolute bottom-3 left-4 font-serif text-lg text-creme sm:text-xl">
                  {u.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
