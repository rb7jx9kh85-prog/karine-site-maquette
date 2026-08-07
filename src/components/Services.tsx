import Reveal from "./Reveal";

const services = [
  {
    title: "Gâteaux personnalisés",
    text: "Créations sur mesure pour anniversaires, fêtes et événements — pensées autour de votre thème, vos couleurs et votre histoire.",
  },
  {
    title: "Biscuits personnalisés",
    text: "Des créations originales et personnalisables, parfaites à offrir ou pour accompagner un événement.",
  },
  {
    title: "Créations événementielles",
    text: "Baptêmes, anniversaires, fêtes de famille et demandes spéciales — chaque occasion mérite sa propre création.",
  },
];

export default function Services() {
  return (
    <section id="prestations" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <Reveal className="mb-12 max-w-xl sm:mb-16">
        <p className="font-script text-2xl leading-none text-framboise">
          Prestations
        </p>
        <h2 className="mt-3 font-serif text-3xl font-medium text-chocolat sm:text-4xl">
          Ce que Karine imagine pour vous
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 120}>
            <div className="group h-full rounded-2xl border border-chocolat/10 bg-white/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-framboise/40 hover:shadow-xl hover:shadow-framboise/10">
              <span className="font-serif text-3xl text-or">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-xl font-medium text-chocolat">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-chocolat/65">
                {s.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
