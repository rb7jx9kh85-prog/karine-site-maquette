"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { href: "#creations", label: "Créations" },
  { href: "#prestations", label: "Prestations" },
  { href: "#a-propos", label: "À propos" },
  { href: "#commander", label: "Comment commander" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`w-full max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled
            ? "border-chocolat/10 bg-creme/90 shadow-[0_8px_30px_rgba(74,31,15,0.08)] backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav className="flex items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="#accueil"
            className="font-serif text-lg font-medium tracking-tight text-chocolat sm:text-xl"
          >
            Karine <span className="text-framboise">Kayser</span>
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-[0.95rem] text-chocolat/80 transition-colors hover:text-framboise"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden rounded-full bg-chocolat px-5 py-2.5 text-sm font-medium text-creme transition-all hover:bg-framboise lg:inline-block"
          >
            Demander une création
          </a>

          <button
            aria-label="Ouvrir le menu"
            onClick={() => setOpen((o) => !o)}
            className="flex flex-col items-end gap-1.5 p-2 lg:hidden"
          >
            <span
              className={`h-[2px] bg-chocolat transition-all duration-300 ${
                open ? "w-6 translate-y-2 rotate-45" : "w-6"
              }`}
            />
            <span
              className={`h-[2px] bg-chocolat transition-all duration-300 ${
                open ? "opacity-0" : "w-4"
              }`}
            />
            <span
              className={`h-[2px] bg-chocolat transition-all duration-300 ${
                open ? "w-6 -translate-y-2 -rotate-45" : "w-6"
              }`}
            />
          </button>
        </nav>

        <div
          className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col gap-1 px-4 pb-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base text-chocolat/85 transition-colors hover:bg-rose/30 hover:text-framboise"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-chocolat px-5 py-3 text-center text-sm font-medium text-creme"
                >
                  Demander une création
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
