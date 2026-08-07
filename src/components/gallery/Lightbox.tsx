"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import type { Creation } from "@/lib/creations";

interface LightboxProps {
  items: Creation[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export default function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  const goPrev = useCallback(
    () => onIndexChange((index - 1 + items.length) % items.length),
    [index, items.length, onIndexChange]
  );
  const goNext = useCallback(
    () => onIndexChange((index + 1) % items.length),
    [index, items.length, onIndexChange]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, goPrev, goNext]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center bg-chocolat/95 p-4 opacity-0 backdrop-blur-sm"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Fermer"
        onClick={onClose}
        className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-creme/10 text-creme transition-all hover:rotate-90 hover:bg-creme/20"
      >
        ✕
      </button>

      <button
        type="button"
        aria-label="Création précédente"
        onClick={(e) => {
          e.stopPropagation();
          goPrev();
        }}
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-creme/10 text-creme transition-all hover:-translate-x-0.5 hover:bg-creme/20 sm:left-6"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Création suivante"
        onClick={(e) => {
          e.stopPropagation();
          goNext();
        }}
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-creme/10 text-creme transition-all hover:translate-x-0.5 hover:bg-creme/20 sm:right-6"
      >
        ›
      </button>

      <figure
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[85vh] w-full max-w-3xl flex-col items-center"
      >
        {/* Keyed on the source so each navigation replays the fade. */}
        <div
          key={item.src}
          className="relative aspect-[4/5] max-h-[75vh] w-full animate-fade-up overflow-hidden rounded-2xl opacity-0"
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="90vw"
            className="object-contain"
          />
        </div>
        <figcaption className="mt-4 text-center">
          <p className="font-serif text-lg text-creme">{item.title}</p>
          <p className="text-xs tracking-wide text-rose uppercase">
            {item.universe}
          </p>
          <p className="mt-1 text-xs text-creme/40">
            {index + 1} / {items.length}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
