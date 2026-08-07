import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { creations } from "@/lib/creations";
import { site } from "@/lib/site";

export default function TrustBand() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
      <Reveal direction="zoom">
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-chocolat/10 bg-white/50 px-6 py-10 sm:grid-cols-4 sm:px-10">
          <div className="text-center">
            <p className="font-serif text-2xl text-framboise sm:text-3xl">
              {site.since}
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-chocolat/60 uppercase">
              Créations artisanales depuis
            </p>
          </div>
          <div className="text-center">
            <p className="font-serif text-2xl text-framboise sm:text-3xl">
              <CountUp to={creations.length} suffix="+" />
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-chocolat/60 uppercase">
              Créations en portfolio
            </p>
          </div>
          <div className="text-center">
            <p className="font-serif text-2xl text-framboise sm:text-3xl">
              <CountUp to={100} suffix="%" />
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-chocolat/60 uppercase">
              Fait main, sur mesure
            </p>
          </div>
          <div className="text-center">
            <p className="font-serif text-2xl text-framboise sm:text-3xl">
              {site.address.city}
            </p>
            <p className="mt-1.5 text-xs tracking-wide text-chocolat/60 uppercase">
              {site.address.region}, Suisse
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
