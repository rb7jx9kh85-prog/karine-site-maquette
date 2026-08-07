import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { steps } from "@/lib/content";

export default function ProcessPreview() {
  return (
    <section className="bg-chocolat py-20 text-creme sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          tone="light"
          eyebrow="Comment ça marche"
          title="Commander est plus simple qu'il n'y paraît"
          intro="Vous n'avez pas besoin de savoir exactement ce que vous voulez — c'est le travail de Karine de vous aider à l'imaginer."
          className="mb-14 sm:mb-20"
        />

        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 120}>
              <div className="group relative border-t border-creme/15 pt-6">
                {/* Line that fills in on hover, echoing the progress idea. */}
                <span className="absolute -top-px left-0 h-px w-0 bg-or transition-all duration-700 group-hover:w-full" />
                <span className="font-serif text-4xl text-or">{step.n}</span>
                <h3 className="mt-4 font-serif text-lg font-medium text-creme">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-creme/60">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200} className="mt-14">
          <ButtonLink href="/commander" variant="ghost">
            Tout savoir sur la commande
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
