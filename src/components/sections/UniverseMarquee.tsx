import { universes } from "@/lib/creations";

/**
 * Slow horizontal band of universe names. The list is rendered twice so the
 * track can loop seamlessly by translating exactly half its width.
 */
export default function UniverseMarquee() {
  const names = universes.map((u) => u.name);

  return (
    <div
      aria-hidden
      className="marquee relative flex overflow-hidden border-y border-chocolat/10 bg-creme-dark py-5 select-none"
    >
      {/* Fade the names out at both ends, using the band's own background so
          the gradient stays invisible. */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-creme-dark to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-creme-dark to-transparent" />

      <div className="marquee-track flex w-max shrink-0 items-center gap-10 pr-10">
        {[...names, ...names].map((name, i) => (
          <span key={`${name}-${i}`} className="flex items-center gap-10">
            <span className="font-serif text-xl text-chocolat/45 sm:text-2xl">
              {name}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-or" />
          </span>
        ))}
      </div>
    </div>
  );
}
