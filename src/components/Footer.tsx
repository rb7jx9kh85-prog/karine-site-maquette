export default function Footer() {
  return (
    <footer className="bg-chocolat pb-8 pt-10 text-creme/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-serif text-xl text-creme">Karine Kayser</p>
          <p className="mt-1 text-sm">Cake Designer</p>
          <p className="text-sm">Monthey · Valais</p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-1 text-xs tracking-wide text-creme/40 uppercase">
            Navigation
          </span>
          <a href="#creations" className="w-fit transition-colors hover:text-rose">
            Créations
          </a>
          <a href="#prestations" className="w-fit transition-colors hover:text-rose">
            Prestations
          </a>
          <a href="#a-propos" className="w-fit transition-colors hover:text-rose">
            À propos
          </a>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <span className="mb-1 text-xs tracking-wide text-creme/40 uppercase">
            Contact
          </span>
          <a href="tel:+41793210592" className="w-fit transition-colors hover:text-rose">
            079 321 05 92
          </a>
          <a
            href="mailto:gillioz_karine@yahoo.de"
            className="w-fit transition-colors hover:text-rose"
          >
            gillioz_karine@yahoo.de
          </a>
          <span>Chemin d&apos;Arche 19B, 1870 Monthey</span>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-creme/10 px-5 pt-6 text-xs text-creme/40 sm:px-6">
        © {new Date().getFullYear()} Karine Kayser — Tous droits réservés.
      </div>
    </footer>
  );
}
