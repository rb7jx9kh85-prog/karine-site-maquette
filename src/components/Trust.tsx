import Reveal from "./Reveal";

const points = [
  { value: "2015", label: "Créations artisanales depuis" },
  { value: "100%", label: "Sur mesure" },
  { value: "Local", label: "Artisan valaisan" },
  { value: "Monthey", label: "Valais, Suisse" },
];

export default function Trust() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-chocolat/10 bg-white/50 px-6 py-10 sm:grid-cols-4 sm:px-10">
          {points.map((p) => (
            <div key={p.label} className="text-center">
              <p className="font-serif text-2xl text-framboise sm:text-3xl">
                {p.value}
              </p>
              <p className="mt-1.5 text-xs tracking-wide text-chocolat/60 uppercase">
                {p.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
