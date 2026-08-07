"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Counts up to `to` as the number approaches the viewport.
 *
 * `null` means "the animation never started": the final value is rendered
 * instead, which is what the server, a browser without JavaScript and a
 * visitor who prefers reduced motion all get.
 */
export default function CountUp({
  to,
  suffix = "",
  duration = 1400,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          // Ease-out cubic, so the number slows down as it lands.
          setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else setValue(null);
        };
        frame = requestAnimationFrame(tick);
      },
      // Generous margin: the count starts while the number is still below the
      // fold, so the visitor never sees it snap back to zero.
      { threshold: 0, rootMargin: "0px 0px 25% 0px" }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={className}>
      {value ?? to}
      {suffix}
    </span>
  );
}
