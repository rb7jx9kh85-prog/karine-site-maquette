import type { Metadata } from "next";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { site, whatsappLink } from "@/lib/site";

const whatsappMessage = "Bonjour Karine, ";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Karine Kayser, cake designer à Monthey en Valais : téléphone, email et adresse de l'atelier.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    label: "WhatsApp",
    value: site.contact.phone,
    href: whatsappLink(whatsappMessage),
    hint: "Le plus rapide, et idéal pour envoyer des photos d'inspiration.",
  },
  {
    label: "Téléphone",
    value: site.contact.phone,
    href: site.contact.phoneHref,
    hint: "Pour les questions rapides et les disponibilités.",
  },
  {
    label: "Email",
    value: site.contact.email,
    href: site.contact.emailHref,
    hint: "Idéal pour décrire un projet en détail.",
  },
  {
    label: "Atelier",
    value: `${site.address.street}, ${site.address.postalCode} ${site.address.city}`,
    href: null,
    hint: "Le point de retrait de votre création, en Valais.",
  },
];

const helpful = [
  "La date de l'événement et l'occasion célébrée.",
  "Le nombre de personnes, même approximatif.",
  "Le thème, un personnage, une passion ou une couleur.",
  "Une photo d'inspiration si vous en avez une.",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Une idée en tête ?"
        title="Parlons de votre création"
        intro="Parlez à Karine de votre événement, de votre thème ou simplement de ce que vous aimez. Chaque création commence par une idée — même floue."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="/commander#commande" variant="framboise">
            Remplir le formulaire de commande
          </ButtonLink>
          <WhatsAppButton message={whatsappMessage} variant="outline">
            WhatsApp
          </WhatsAppButton>
          <ButtonLink href={site.contact.phoneHref} variant="outline">
            Appeler le {site.contact.phone}
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel, i) => {
            const content = (
              <div className="group h-full rounded-2xl border border-chocolat/10 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-framboise/40 hover:shadow-xl hover:shadow-framboise/10">
                <p className="text-xs tracking-wide text-chocolat/50 uppercase">
                  {channel.label}
                </p>
                <p className="mt-3 font-serif text-xl break-words text-chocolat transition-colors duration-300 group-hover:text-framboise">
                  {channel.value}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-chocolat/60">
                  {channel.hint}
                </p>
              </div>
            );

            return (
              <Reveal key={channel.label} delay={i * 120}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    className="block h-full"
                    {...(channel.label === "WhatsApp"
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {content}
                  </a>
                ) : (
                  content
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-creme-dark/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-16">
          <SectionHeading
            eyebrow="Pour aller plus vite"
            title="Ce qui aide Karine à vous répondre"
            intro="Rien n'est obligatoire. Mais si vous avez déjà ces éléments en tête, la première réponse sera bien plus précise."
            className="lg:col-span-5"
          />

          <Reveal direction="right" delay={120} className="lg:col-span-7">
            <ul className="flex flex-col gap-4">
              {helpful.map((line, i) => (
                <li
                  key={line}
                  className="flex items-start gap-4 border-t border-chocolat/10 pt-4 text-base leading-relaxed text-chocolat/75"
                >
                  <span className="font-serif text-xl text-or">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {line}
                </li>
              ))}
            </ul>

            <p className="font-script mt-8 text-2xl leading-snug text-framboise">
              et si vous ne savez pas encore, écrivez quand même.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-chocolat py-24 text-center text-creme sm:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 right-0 h-72 w-72 animate-drift rounded-full bg-framboise/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 animate-drift rounded-full bg-or/10 blur-3xl [animation-delay:-8s]"
        />
        <div className="relative mx-auto max-w-2xl px-5 sm:px-6">
          <Reveal>
            <p className="font-script text-2xl leading-none text-rose">
              À très vite
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium text-balance text-creme sm:text-5xl">
              {site.name}
            </h2>
            <p className="mt-4 text-creme/60">
              {site.job} · {site.address.city}, {site.address.region} — depuis{" "}
              {site.since}
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/commander#commande" variant="framboise">
                Demander une création personnalisée
              </ButtonLink>
              <WhatsAppButton message={whatsappMessage} variant="ghost">
                Écrire sur WhatsApp
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
