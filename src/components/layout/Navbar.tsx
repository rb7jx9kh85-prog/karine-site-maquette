"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the open mobile menu.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`w-full max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled || open
            ? "border-chocolat/10 bg-creme/90 shadow-[0_8px_30px_rgba(74,31,15,0.08)] backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Navigation principale"
          className="flex items-center justify-between px-4 py-3 sm:px-6"
        >
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="font-serif text-lg font-medium tracking-tight text-chocolat transition-opacity hover:opacity-80 sm:text-xl"
          >
            Karine <span className="text-framboise">Kayser</span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    data-active={active}
                    aria-current={active ? "page" : undefined}
                    className={`link-underline text-[0.95rem] transition-colors ${
                      active
                        ? "text-framboise"
                        : "text-chocolat/80 hover:text-framboise"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/commander#commande"
            className="btn-shine hidden rounded-full bg-chocolat px-5 py-2.5 text-sm font-medium text-creme transition-all duration-300 hover:-translate-y-0.5 hover:bg-framboise lg:inline-block"
          >
            Demander une création
          </Link>

          <button
            type="button"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
            className="flex flex-col items-end gap-1.5 p-2 lg:hidden"
          >
            <span
              className={`h-[2px] w-6 bg-chocolat transition-all duration-300 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-[2px] bg-chocolat transition-all duration-300 ${
                open ? "w-6 opacity-0" : "w-4"
              }`}
            />
            <span
              className={`h-[2px] w-6 bg-chocolat transition-all duration-300 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </nav>

        <div
          id="menu-mobile"
          className={`grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col gap-1 px-4 pb-4">
              {navLinks.map((link, i) => {
                const active = isActive(link.href);
                return (
                  <li
                    key={link.href}
                    className="transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      transitionDelay: open ? `${80 + i * 45}ms` : "0ms",
                      opacity: open ? 1 : 0,
                      transform: open ? "none" : "translateY(-8px)",
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-lg px-3 py-3 text-base transition-colors ${
                        active
                          ? "bg-rose/30 text-framboise"
                          : "text-chocolat/85 hover:bg-rose/20 hover:text-framboise"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  href="/commander#commande"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-chocolat px-5 py-3 text-center text-sm font-medium text-creme"
                >
                  Demander une création
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
