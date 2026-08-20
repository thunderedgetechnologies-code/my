import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "gold" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-linear-to-r from-[#0c1bae] to-[#3486fe] text-white shadow-[0_10px_24px_rgba(12,90,219,0.28)] hover:brightness-110",
  secondary:
    "border border-white/25 bg-white/5 text-white hover:bg-white/10",
  ghost:
    "border border-navy-900/15 bg-white text-navy-900 hover:border-blue-600 hover:text-blue-600",
  gold: "bg-gold-500 text-navy-950 hover:bg-gold-400",
  light: "bg-white text-navy-900 hover:bg-paper",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center px-6 text-sm font-semibold tracking-wide transition",
        styles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  type = "submit",
  disabled,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "submit" | "button";
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex h-12 items-center justify-center px-6 text-sm font-semibold tracking-wide transition disabled:opacity-60",
        styles[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}
