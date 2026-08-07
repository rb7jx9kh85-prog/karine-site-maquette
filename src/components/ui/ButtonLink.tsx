import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "framboise" | "ghost";

const base =
  "btn-shine inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-center text-sm font-medium transition-all duration-300 hover:-translate-y-0.5";

const variants: Record<Variant, string> = {
  primary:
    "bg-chocolat text-creme shadow-lg shadow-chocolat/20 hover:bg-framboise hover:shadow-framboise/30",
  framboise:
    "bg-framboise text-creme shadow-lg shadow-framboise/30 hover:bg-rose hover:text-chocolat",
  outline:
    "border border-chocolat/25 text-chocolat hover:border-framboise hover:text-framboise",
  ghost:
    "border border-creme/25 text-creme hover:border-rose hover:text-rose",
};

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  href: string;
  variant?: Variant;
  children: ReactNode;
}

/**
 * The site's call-to-action. Internal routes go through <Link> for client-side
 * navigation; `tel:` and `mailto:` fall back to a plain anchor.
 */
export default function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const isExternal = !href.startsWith("/");

  if (isExternal) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
