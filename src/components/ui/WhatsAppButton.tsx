import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/site";

interface WhatsAppButtonProps {
  message: string;
  children: ReactNode;
  /** "outline" suits light backgrounds, "ghost" suits the dark chocolat ones. */
  variant?: "solid" | "outline" | "ghost";
  className?: string;
}

const base =
  "btn-shine inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-center text-sm font-medium transition-all duration-300 hover:-translate-y-0.5";

const variants = {
  solid: "bg-[#25D366] text-[#04160c] shadow-lg shadow-[#25D366]/30 hover:brightness-105",
  outline:
    "border border-chocolat/25 text-chocolat hover:border-[#25D366] hover:text-[#128C4A]",
  ghost: "border border-creme/25 text-creme hover:border-rose hover:text-rose",
};

/** Opens WhatsApp with a conversation pre-filled, so visitors just hit send. */
export default function WhatsAppButton({
  message,
  children,
  variant = "solid",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 fill-current"
      >
        <path d="M17.47 14.38c-.29-.15-1.73-.85-2-.95-.27-.1-.46-.15-.66.15-.2.29-.76.94-.93 1.14-.17.2-.34.22-.63.07-.29-.15-1.22-.45-2.32-1.43-.86-.76-1.44-1.7-1.6-1.99-.17-.29-.02-.44.13-.59.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.58-.9-2.17-.24-.57-.48-.5-.66-.5-.17-.01-.37-.01-.56-.01-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.43 0 1.43 1.04 2.82 1.19 3.01.15.2 2.05 3.13 4.96 4.39.69.3 1.23.48 1.65.61.69.22 1.32.19 1.82.11.55-.08 1.73-.71 1.98-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.2-.56-.34Z" />
        <path d="M12.02 2C6.5 2 2.02 6.48 2.02 12c0 1.85.5 3.58 1.37 5.07L2 22l5.07-1.35A9.95 9.95 0 0 0 12.02 22C17.53 22 22 17.52 22 12S17.53 2 12.02 2Zm0 18.15a8.1 8.1 0 0 1-4.15-1.14l-.3-.18-3.01.8.8-2.93-.19-.3a8.13 8.13 0 1 1 6.85 3.75Z" />
      </svg>
      {children}
    </a>
  );
}
