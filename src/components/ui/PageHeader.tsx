import type { ReactNode } from "react";

interface PageHeaderProps {
  /** Handwritten line above the title. */
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

/**
 * Opening block shared by every inner page. Its parts animate in on load with
 * a short stagger, which gives each navigation a consistent entrance.
 */
export default function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 animate-drift rounded-full bg-rose/35 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 animate-drift rounded-full bg-or/20 blur-3xl [animation-delay:-6s]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <p className="animate-fade-up font-script text-2xl leading-none text-framboise opacity-0">
          {eyebrow}
        </p>
        <h1
          className="mt-3 max-w-3xl animate-fade-up font-serif text-[2.4rem] leading-[1.1] font-medium text-balance text-chocolat opacity-0 sm:text-5xl lg:text-[3.4rem]"
          style={{ animationDelay: "100ms" }}
        >
          {title}
        </h1>
        {intro && (
          <p
            className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-chocolat/70 opacity-0 sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            {intro}
          </p>
        )}
        {children && (
          <div
            className="mt-9 animate-fade-up opacity-0"
            style={{ animationDelay: "300ms" }}
          >
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
