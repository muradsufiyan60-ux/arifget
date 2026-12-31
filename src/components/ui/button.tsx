import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "on-dark" | "outline-dark";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
  /** Open external URLs in a new tab (defaults to same tab for seamless Arifget handoff) */
  newTab?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-primary text-white shadow-[0_1px_2px_rgba(16,24,40,0.08),0_6px_16px_-6px_rgba(49,87,232,0.45)] ring-1 ring-inset ring-white/15 hover:bg-brand-primary-hover hover:shadow-[0_2px_4px_rgba(16,24,40,0.1),0_10px_22px_-8px_rgba(49,87,232,0.55)] active:translate-y-[0.5px]",
  secondary:
    "bg-white text-brand-dark border border-brand-border shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:border-brand-border-strong hover:bg-brand-surface active:translate-y-[0.5px]",
  ghost:
    "bg-transparent text-brand-text-muted hover:text-brand-dark hover:bg-brand-surface",
  "on-dark":
    "bg-white text-brand-dark shadow-[0_1px_2px_rgba(0,0,0,0.12),0_8px_24px_-8px_rgba(255,255,255,0.22)] hover:bg-brand-surface active:translate-y-[0.5px]",
  "outline-dark":
    "bg-white/[0.06] text-white border border-white/20 backdrop-blur-sm hover:bg-white/[0.12] hover:border-white/35 active:translate-y-[0.5px]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13.5px] gap-1.5 rounded-[10px]",
  md: "h-11 px-5 text-[14.5px] gap-2 rounded-[11px]",
  lg: "h-12 px-6 text-[15px] gap-2 rounded-[12px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  ariaLabel,
  onClick,
  newTab = false,
}: ButtonLinkProps) {
  const classes = `group inline-flex items-center justify-center font-medium tracking-[-0.01em] whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;
  const isExternal = /^https?:\/\//i.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        aria-label={ariaLabel}
        onClick={onClick}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      className={classes}
    >
      {children}
    </Link>
  );
}
