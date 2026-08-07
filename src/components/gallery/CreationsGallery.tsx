"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "./Lightbox";
import { categories, creations, type Category } from "@/lib/creations";

type Filter = Category | "tous";

export default function CreationsGallery() {
  const [active, setActive] = useState<Filter>("tous");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      active === "tous"
        ? creations
        : creations.filter((c) => c.category === active),
    [active]
  );

  const selectFilter = (key: Filter) => {
    setActive(key);
    // The lightbox indexes into `filtered`; closing it avoids landing on a
    // creation that the new filter no longer contains.
    setLightboxIndex(null);
  };

  return (
    <>
      <div
        role="group"
        aria-label="Filtrer les créations"
        className="no-scrollbar mb-10 flex gap-2 overflow-x-auto pb-1"
      >
        {categories.map((c) => (
          <button
            key={c.key}
            type="button"
            aria-pressed={active === c.key}
            onClick={() => selectFilter(c.key)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 ${
              active === c.key
                ? "border-chocolat bg-chocolat text-creme"
                : "border-chocolat/15 text-chocolat/70 hover:border-framboise hover:text-framboise"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p className="mb-6 text-sm text-chocolat/50">
        {filtered.length} création{filtered.length > 1 ? "s" : ""}
      </p>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((item, i) => (
          <Reveal
            key={item.src}
            direction="blur"
            delay={(i % 3) * 90}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-chocolat/5 text-left"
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
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-chocolat/80 via-chocolat/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="translate-y-2 text-[0.7rem] font-medium tracking-wide text-rose uppercase transition-transform duration-500 group-hover:translate-y-0">
                  {item.universe}
                </span>
                <span className="translate-y-2 font-serif text-base text-creme transition-transform duration-500 delay-75 group-hover:translate-y-0">
                  {item.title}
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onIndexChange={setLightboxIndex}
        />
      )}
    </>
  );
}
