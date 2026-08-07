import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  /** Handwritten line above the title. */
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Light variant for sections sitting on the chocolate background. */
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const light = tone === "light";

  return (
    <Reveal
      className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"} ${className}`}
    >
      <p
        className={`font-script text-2xl leading-none ${light ? "text-rose" : "text-framboise"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-3xl font-medium text-balance sm:text-4xl ${
          light ? "text-creme" : "text-chocolat"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            light ? "text-creme/65" : "text-chocolat/65"
          }`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
