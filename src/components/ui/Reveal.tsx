"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

export type RevealDirection = "up" | "down" | "left" | "right" | "zoom" | "blur";

interface RevealProps {
  children: ReactNode;
  /** Direction the element travels from as it appears. */
  direction?: RevealDirection;
  /** Delay in milliseconds, handy for staggering a list. */
  delay?: number;
  className?: string;
  /** Render as something other than a div, e.g. "li" or "section". */
  as?: ElementType;
}

/**
 * Unveils its children the first time they scroll into view. The animation
 * itself lives in globals.css, which also neutralises it when the visitor
 * asks for reduced motion.
 */
export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Anything already on screen at mount (or in a browser without the API)
    // is shown straight away rather than waiting for a scroll that may never
    // happen.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("is-visible");
        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${direction} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
