import Link from "next/link";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-chocolat pt-14 pb-8 text-creme/70">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl text-creme">{site.name}</p>
          <p className="mt-1 text-sm">{site.job}</p>
          <p className="text-sm">
            {site.address.city} · {site.address.region}
          </p>
          <p className="font-script mt-4 text-xl text-rose">
            fait main, depuis {site.since}
          </p>
        </div>

        <nav aria-label="Navigation de bas de page">
          <p className="mb-3 text-xs tracking-wide text-creme/40 uppercase">
            Navigation
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline w-fit transition-colors hover:text-rose"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-xs tracking-wide text-creme/40 uppercase">
            Contact
          </p>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <a
                href={site.contact.phoneHref}
                className="w-fit transition-colors hover:text-rose"
              >
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={site.contact.emailHref}
                className="w-fit break-words transition-colors hover:text-rose"
              >
                {site.contact.email}
              </a>
            </li>
            <li>
              <address className="not-italic">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-creme/10 px-5 pt-6 text-xs text-creme/40 sm:px-6">
        © {new Date().getFullYear()} {site.name} — Tous droits réservés.
      </div>
    </footer>
  );
}
