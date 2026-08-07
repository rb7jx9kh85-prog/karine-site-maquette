import ButtonLink from "@/components/ui/ButtonLink";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

export default function ServicesPreview() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <SectionHeading
        eyebrow="Prestations"
        title="Ce que Karine imagine pour vous"
        className="mb-12 sm:mb-16"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={i * 120}>
            <div className="group h-full rounded-2xl border border-chocolat/10 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-framboise/40 hover:shadow-xl hover:shadow-framboise/10">
              <span className="font-serif text-3xl text-or transition-colors duration-300 group-hover:text-framboise">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-xl font-medium text-chocolat">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-chocolat/65">
                {service.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200} className="mt-10">
        <ButtonLink href="/prestations" variant="outline">
          Voir le détail des prestations
        </ButtonLink>
      </Reveal>
    </section>
  );
}
