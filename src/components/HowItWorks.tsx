import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Vous partagez votre idée",
    text: "Un thème, une passion, une couleur, ou simplement une ambiance — pas besoin de tout savoir à l'avance.",
  },
  {
    n: "02",
    title: "Karine imagine votre création",
    text: "Elle transforme votre idée en un concept sur mesure, pensé pour l'occasion et pour vous.",
  },
  {
    n: "03",
    title: "Votre gâteau prend vie",
    text: "Façonné à la main, avec minutie, dans l'atelier de Karine à Monthey.",
  },
  {
    n: "04",
    title: "Vous le récupérez pour le grand jour",
    text: "Prêt à émerveiller petits et grands, exactement comme imaginé.",
  },
];

export default function HowItWorks() {
  return (
    <section id="commander" className="bg-chocolat py-20 text-creme sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mb-14 max-w-xl sm:mb-20">
          <p className="font-script text-2xl leading-none text-rose">
            Comment ça marche
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-creme sm:text-4xl">
            Commander est plus simple qu&apos;il n&apos;y paraît
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-creme/65 sm:text-base">
            Vous n&apos;avez pas besoin de savoir exactement ce que vous
            voulez — c&apos;est le travail de Karine de vous aider à
            l&apos;imaginer.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="relative border-t border-creme/15 pt-6">
                <span className="font-serif text-4xl text-or">{s.n}</span>
                <h3 className="mt-4 font-serif text-lg font-medium text-creme">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-creme/60">
                  {s.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
