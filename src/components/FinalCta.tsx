import Reveal from "./Reveal";

export default function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-chocolat py-24 text-creme sm:py-32">
      <div className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full bg-framboise/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-or/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
        <Reveal>
          <p className="font-script text-2xl leading-none text-rose">
            Une idée en tête ?
          </p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-balance text-creme sm:text-5xl">
            Parlons de votre création
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-creme/70 sm:text-lg">
            Parlez à Karine de votre événement, de votre thème ou simplement
            de ce que vous aimez. Chaque création commence par une idée.
          </p>

          <div className="mt-9 flex justify-center">
            <a
              href="mailto:gillioz_karine@yahoo.de"
              className="rounded-full bg-framboise px-8 py-4 text-sm font-medium text-creme shadow-lg shadow-framboise/30 transition-all hover:-translate-y-0.5 hover:bg-rose hover:text-chocolat"
            >
              Demander une création personnalisée
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-lg grid-cols-1 gap-6 border-t border-creme/15 pt-8 text-sm sm:grid-cols-3">
            <a
              href="tel:+41793210592"
              className="transition-colors hover:text-rose"
            >
              <p className="text-xs tracking-wide text-creme/50 uppercase">
                Téléphone
              </p>
              <p className="mt-1 font-medium">079 321 05 92</p>
            </a>
            <div>
              <p className="text-xs tracking-wide text-creme/50 uppercase">
                Adresse
              </p>
              <p className="mt-1 font-medium">
                Chemin d&apos;Arche 19B
                <br />
                1870 Monthey
              </p>
            </div>
            <a
              href="mailto:gillioz_karine@yahoo.de"
              className="break-words transition-colors hover:text-rose"
            >
              <p className="text-xs tracking-wide text-creme/50 uppercase">
                Email
              </p>
              <p className="mt-1 font-medium">gillioz_karine@yahoo.de</p>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
