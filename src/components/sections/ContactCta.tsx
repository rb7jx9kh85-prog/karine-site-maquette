import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { site } from "@/lib/site";

const whatsappMessage =
  "Bonjour Karine, je souhaiterais commander une création personnalisée. Voici mon idée : ";

interface ContactCtaProps {
  eyebrow?: string;
  title?: string;
  text?: string;
}

/** Closing invitation, reused at the bottom of every page. */
export default function ContactCta({
  eyebrow = "Une idée en tête ?",
  title = "Parlons de votre création",
  text = "Parlez à Karine de votre événement, de votre thème ou simplement de ce que vous aimez. Chaque création commence par une idée.",
}: ContactCtaProps) {
  return (
    <section className="relative overflow-hidden bg-chocolat py-24 text-creme sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-0 h-72 w-72 animate-drift rounded-full bg-framboise/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 animate-drift rounded-full bg-or/10 blur-3xl [animation-delay:-8s]"
      />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
        <Reveal>
          <p className="font-script text-2xl leading-none text-rose">{eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl font-medium text-balance text-creme sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-creme/70 sm:text-lg">
            {text}
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/commander#commande" variant="framboise">
              Demander une création personnalisée
            </ButtonLink>
            <WhatsAppButton message={whatsappMessage} variant="ghost">
              Écrire sur WhatsApp
            </WhatsAppButton>
          </div>

          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-6 border-t border-creme/15 pt-8 text-sm sm:grid-cols-3">
            <a
              href={site.contact.phoneHref}
              className="transition-colors hover:text-rose"
            >
              <p className="text-xs tracking-wide text-creme/50 uppercase">
                Téléphone
              </p>
              <p className="mt-1 font-medium">{site.contact.phone}</p>
            </a>
            <div>
              <p className="text-xs tracking-wide text-creme/50 uppercase">
                Adresse
              </p>
              <p className="mt-1 font-medium">
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </p>
            </div>
            <a
              href={site.contact.emailHref}
              className="break-words transition-colors hover:text-rose"
            >
              <p className="text-xs tracking-wide text-creme/50 uppercase">
                Email
              </p>
              <p className="mt-1 font-medium">{site.contact.email}</p>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
