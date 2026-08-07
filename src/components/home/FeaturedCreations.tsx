import Image from "next/image";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { creations, featuredCreations } from "@/lib/creations";

export default function FeaturedCreations() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Le portfolio"
          title="Une création pour chaque histoire"
        />
        <Reveal delay={120} className="shrink-0">
          <ButtonLink href="/creations" variant="outline">
            Voir les {creations.length} créations
          </ButtonLink>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {featuredCreations.map((item, i) => (
          <Reveal key={item.src} direction="zoom" delay={i * 130}>
            <Link
              href="/creations"
              className="group block overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-chocolat/5">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolat/75 via-chocolat/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[0.7rem] font-medium tracking-wide text-rose uppercase">
                    {item.universe}
                  </span>
                  <p className="font-serif text-lg text-creme">{item.title}</p>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
