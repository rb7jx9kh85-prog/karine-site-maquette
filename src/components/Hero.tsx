import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48"
    >
      {/* soft background accents */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-rose/40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-32 h-72 w-72 rounded-full bg-or/20 blur-3xl" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-6">
        {/* Text block */}
        <div className="relative z-10 animate-fade-up opacity-0 lg:col-span-6">
          <p className="mb-5 flex items-center gap-2 text-sm font-medium tracking-wide text-framboise-dark">
            <span className="h-px w-8 bg-framboise-dark/60" />
            Cake Designer · Monthey, Valais
          </p>
          <h1 className="font-serif text-[2.6rem] leading-[1.08] font-medium text-balance text-chocolat sm:text-6xl lg:text-[3.75rem]">
            Des créations uniques pour des moments qui le sont{" "}
            <span className="font-script text-framboise text-[1.15em] font-normal">
              tout autant
            </span>
            .
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-chocolat/75 sm:text-lg">
            Gâteaux personnalisés, biscuits et créations sucrées imaginés
            avec passion pour vos anniversaires, baptêmes et événements.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#creations"
              className="rounded-full bg-chocolat px-7 py-3.5 text-center text-sm font-medium text-creme shadow-lg shadow-chocolat/20 transition-all hover:-translate-y-0.5 hover:bg-framboise hover:shadow-framboise/30"
            >
              Découvrir les créations
            </a>
            <a
              href="#contact"
              className="rounded-full border border-chocolat/25 px-7 py-3.5 text-center text-sm font-medium text-chocolat transition-all hover:-translate-y-0.5 hover:border-framboise hover:text-framboise"
            >
              Imaginer mon gâteau
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium tracking-wide text-chocolat/55 uppercase">
            <span>Créations artisanales</span>
            <span className="h-1 w-1 rounded-full bg-or" />
            <span>Sur mesure</span>
            <span className="h-1 w-1 rounded-full bg-or" />
            <span>Monthey</span>
          </div>
        </div>

        {/* Visual composition */}
        <div className="relative z-10 lg:col-span-6">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              className="animate-fade-up relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] opacity-0 shadow-[0_30px_70px_-20px_rgba(74,31,15,0.35)]"
              style={{ animationDelay: "150ms" }}
            >
              <Image
                src="/images/creations/racing-mateo-20ans.jpg"
                alt="Gâteau anniversaire course automobile noir, blanc et or réalisé par Karine Kayser"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* floating accent card */}
            <div
              className="animate-fade-up absolute -bottom-8 -left-6 w-44 rounded-2xl border border-white/60 bg-creme/95 p-3.5 opacity-0 shadow-xl shadow-chocolat/10 backdrop-blur sm:-left-10 sm:w-52"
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
              className="animate-fade-up absolute -top-6 -right-4 rounded-2xl bg-chocolat px-4 py-3 text-creme opacity-0 shadow-xl shadow-chocolat/25 sm:-right-8"
              style={{ animationDelay: "600ms" }}
            >
              <p className="text-2xl font-serif leading-none">2015</p>
              <p className="mt-1 text-[0.65rem] tracking-wide text-creme/70 uppercase">
                Depuis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
