import Image from "next/image";
import ButtonLink from "@/components/ui/ButtonLink";
import Parallax from "@/components/ui/Parallax";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 animate-drift rounded-full bg-rose/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 -left-32 h-72 w-72 animate-drift rounded-full bg-or/20 blur-3xl [animation-delay:-7s]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="relative z-10 lg:col-span-6">
          <p className="mb-5 flex animate-fade-up items-center gap-2 text-sm font-medium tracking-wide text-framboise-dark opacity-0">
            <span className="h-px w-8 bg-framboise-dark/60" />
            {site.job} · {site.address.city}, {site.address.region}
          </p>
          <h1
            className="animate-fade-up font-serif text-[2.6rem] leading-[1.08] font-medium text-balance text-chocolat opacity-0 sm:text-6xl lg:text-[3.75rem]"
            style={{ animationDelay: "80ms" }}
          >
            Des créations uniques pour des moments qui le sont{" "}
            <span className="font-script text-[1.15em] font-normal text-framboise">
              tout autant
            </span>
            .
          </h1>
          <p
            className="mt-6 max-w-md animate-fade-up text-base leading-relaxed text-chocolat/75 opacity-0 sm:text-lg"
            style={{ animationDelay: "180ms" }}
          >
            Gâteaux personnalisés, biscuits et créations sucrées imaginés avec
            passion pour vos anniversaires, baptêmes et événements.
          </p>

          <div
            className="mt-9 flex animate-fade-up flex-col gap-3 opacity-0 sm:flex-row sm:items-center"
            style={{ animationDelay: "280ms" }}
          >
            <ButtonLink href="/creations">Découvrir les créations</ButtonLink>
            <ButtonLink href="/commander#commande" variant="outline">
              Imaginer mon gâteau
            </ButtonLink>
          </div>

          <div
            className="mt-10 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium tracking-wide text-chocolat/55 uppercase opacity-0"
            style={{ animationDelay: "380ms" }}
          >
            <span>Créations artisanales</span>
            <span className="h-1 w-1 rounded-full bg-or" />
            <span>Sur mesure</span>
            <span className="h-1 w-1 rounded-full bg-or" />
            <span>{site.address.city}</span>
          </div>
        </div>

        <div className="relative z-10 lg:col-span-6">
          <Parallax speed={0.06} className="relative mx-auto max-w-md lg:max-w-none">
            <div
              className="group relative aspect-[4/5] w-full animate-fade-up overflow-hidden rounded-[2rem] opacity-0 shadow-[0_30px_70px_-20px_rgba(74,31,15,0.35)]"
              style={{ animationDelay: "150ms" }}
            >
              <Image
                src="/images/creations/racing-mateo-20ans.jpg"
                alt="Gâteau anniversaire course automobile noir, blanc et or réalisé par Karine Kayser"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>

            <div
              className="absolute -bottom-8 -left-6 w-44 animate-fade-up rounded-2xl border border-white/60 bg-creme/95 p-3.5 opacity-0 shadow-xl shadow-chocolat/10 backdrop-blur sm:-left-10 sm:w-52"
              style={{ animationDelay: "450ms" }}
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/creations/genesis-feerique-7ans.jpg"
                  alt="Gâteau féerique violet avec fées"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
              <p className="font-script mt-2.5 text-center text-lg leading-none text-framboise">
                un thème, une histoire
              </p>
            </div>

            <div
              className="absolute -top-6 -right-4 animate-fade-up rounded-2xl bg-chocolat px-4 py-3 text-creme opacity-0 shadow-xl shadow-chocolat/25 sm:-right-8"
              style={{ animationDelay: "600ms" }}
            >
              <p className="font-serif text-2xl leading-none">{site.since}</p>
              <p className="mt-1 text-[0.65rem] tracking-wide text-creme/70 uppercase">
                Depuis
              </p>
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
