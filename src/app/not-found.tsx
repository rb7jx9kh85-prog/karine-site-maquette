import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import { navLinks } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden px-5 pt-40 pb-28 sm:px-6 sm:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 animate-drift rounded-full bg-rose/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-32 h-72 w-72 animate-drift rounded-full bg-or/20 blur-3xl [animation-delay:-7s]"
      />

      <div className="relative mx-auto max-w-2xl text-center">
        <p className="animate-fade-up font-script text-2xl leading-none text-framboise opacity-0">
          Oups
        </p>
        <h1
          className="mt-3 animate-fade-up font-serif text-5xl font-medium text-balance text-chocolat opacity-0 sm:text-6xl"
          style={{ animationDelay: "100ms" }}
        >
          Cette page n&apos;existe pas.
        </h1>
        <p
          className="mx-auto mt-6 max-w-md animate-fade-up text-base leading-relaxed text-chocolat/70 opacity-0"
          style={{ animationDelay: "200ms" }}
        >
          Elle a peut-être été mangée. En attendant, voici par où reprendre.
        </p>

        <div
          className="mt-9 flex animate-fade-up justify-center opacity-0"
          style={{ animationDelay: "300ms" }}
        >
          <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
        </div>

        <ul
          className="mt-12 flex animate-fade-up flex-wrap justify-center gap-3 opacity-0"
          style={{ animationDelay: "400ms" }}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-block rounded-full border border-chocolat/15 px-5 py-2.5 text-sm font-medium text-chocolat/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-framboise hover:text-framboise"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
