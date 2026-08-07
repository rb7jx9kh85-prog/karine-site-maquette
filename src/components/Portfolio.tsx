"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { categories, creations, type Category } from "@/lib/creations";

export default function Portfolio() {
  const [active, setActive] = useState<Category | "tous">("tous");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      active === "tous"
        ? creations
        : creations.filter((c) => c.category === active),
    [active]
  );

  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? null : (i - 1 + filtered.length) % filtered.length
      ),
    [filtered.length]
  );
  const next = useCallback(
    () =>
      setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, close, prev, next]);

  const active_item = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="creations" className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-28">
      <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-script text-2xl leading-none text-framboise">
            Le portfolio
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-chocolat sm:text-4xl">
            Une création pour chaque histoire
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-chocolat/65">
          Des anniversaires d&apos;enfants aux célébrations d&apos;adultes, chaque
          gâteau est pensé pour raconter quelque chose d&apos;unique.
        </p>
      </div>

      <div className="no-scrollbar mb-10 flex gap-2 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c.key}
            onClick={() => setActive(c.key)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-all ${
              active === c.key
                ? "border-chocolat bg-chocolat text-creme"
                : "border-chocolat/15 text-chocolat/70 hover:border-framboise hover:text-framboise"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((item, i) => (
          <button
            key={item.src}
            onClick={() => setLightboxIndex(i)}
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-chocolat/5 text-left break-inside-avoid"
            style={{ aspectRatio: `${item.w} / ${item.h}` }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
              loading="lazy"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-chocolat/75 via-chocolat/0 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-[0.7rem] font-medium tracking-wide text-rose uppercase">
                {item.universe}
              </span>
              <span className="font-serif text-base text-creme">
                {item.title}
              </span>
            </div>
          </button>
        ))}
      </div>

      {active_item && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-chocolat/95 p-4 backdrop-blur-sm animate-fade-up"
          style={{ animationDuration: "0.25s" }}
          onClick={close}
        >
          <button
            aria-label="Fermer"
            onClick={close}
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-creme/10 text-creme transition-colors hover:bg-creme/20"
          >
            ✕
          </button>

          <button
            aria-label="Précédent"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-creme/10 text-creme transition-colors hover:bg-creme/20 sm:left-6"
          >
            ‹
          </button>
          <button
            aria-label="Suivant"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-creme/10 text-creme transition-colors hover:bg-creme/20 sm:right-6"
          >
            ›
          </button>

          <div
            className="relative flex max-h-[85vh] w-full max-w-3xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/5] max-h-[75vh] w-full overflow-hidden rounded-2xl">
              <Image
                src={active_item.src}
                alt={active_item.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <p className="mt-4 text-center font-serif text-lg text-creme">
              {active_item.title}
            </p>
            <p className="text-xs tracking-wide text-rose uppercase">
              {active_item.universe}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
