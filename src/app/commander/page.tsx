import type { Metadata } from "next";
import ContactCta from "@/components/sections/ContactCta";
import Accordion from "@/components/ui/Accordion";
import ButtonLink from "@/components/ui/ButtonLink";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { faq, steps } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Commander",
  description:
    "Comment commander un gâteau personnalisé chez Karine Kayser à Monthey : les quatre étapes, de votre idée jusqu'au jour J, et les questions fréquentes.",
  alternates: { canonical: "/commander" },
};

export default function CommanderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Comment ça marche"
        title="Commander est plus simple qu'il n'y paraît"
        intro="Vous n'avez pas besoin de savoir exactement ce que vous voulez — c'est le travail de Karine de vous aider à l'imaginer. Voici comment se déroule une commande, du premier message au jour de la fête."
      >
        <ButtonLink href={site.contact.emailHref}>
          Démarrer une demande
        </ButtonLink>
      </PageHeader>

      <section className="bg-chocolat py-20 text-creme sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <ol className="flex flex-col gap-12 sm:gap-16">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 90}>
                <div className="group relative grid grid-cols-1 gap-6 border-t border-creme/15 pt-8 lg:grid-cols-12 lg:gap-12">
                  {/* Line that fills in as a small progress cue on hover. */}
                  <span
                    aria-hidden
                    className="absolute -top-px left-0 h-px w-0 bg-or transition-all duration-700 group-hover:w-32"
                  />
                  <div className="lg:col-span-4">
                    <span className="font-serif text-5xl text-or sm:text-6xl">
                      {step.n}
                    </span>
                    <h2 className="mt-3 font-serif text-2xl font-medium text-creme sm:text-3xl">
                      {step.title}
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-base leading-relaxed text-creme/75 sm:text-lg">
                      {step.text}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-creme/55">
                      {step.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-6 sm:py-28">
        <SectionHeading
          eyebrow="Questions fréquentes"
          title="Ce qu'on demande le plus souvent"
          intro="Et si votre question n'est pas là, elle mérite une réponse directe : écrivez à Karine."
          className="mb-10 sm:mb-14"
        />
        <Reveal>
          <Accordion items={faq} />
        </Reveal>
      </section>

      <ContactCta
        eyebrow="Première étape"
        title="Partagez votre idée"
        text="Une date, une occasion, un prénom : Karine s'occupe du reste."
      />
    </>
  );
}
