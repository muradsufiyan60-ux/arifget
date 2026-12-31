import Link from "next/link";

interface ArifgetLogoProps {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
}

/**
 * Geometric typographic wordmark for ARIFGET.
 * Uses a precision apex monogram paired with wide-tracked display lettering.
 */
export function ArifgetLogo({
  variant = "dark",
  className = "",
  href = "/",
}: ArifgetLogoProps) {
  const isLight = variant === "light";

  const content = (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        aria-hidden="true"
        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] transition-transform duration-300 group-hover:scale-[1.04] ${
          isLight
            ? "bg-white/12 ring-1 ring-inset ring-white/25"
            : "bg-brand-primary shadow-[0_2px_8px_-2px_rgba(49,87,232,0.5)] ring-1 ring-inset ring-brand-accent/40"
        }`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[18px] w-[18px]"
        >
          <path
            d="M12 3.25L20.5 20H16.25L12 11.4L7.75 20H3.5L12 3.25Z"
            fill="#FFFFFF"
          />
          <path
            d="M12 13.75L14.8 19.35H9.2L12 13.75Z"
            fill={isLight ? "#6D8CFF" : "#A7BCFF"}
          />
        </svg>
      </span>
      <span
        className={`font-display text-[17px] font-bold tracking-[0.12em] uppercase leading-none ${
          isLight ? "text-white" : "text-brand-dark"
        }`}
      >
        ARIF<span className={isLight ? "text-brand-accent" : "text-brand-primary"}>GET</span>
      </span>
    </span>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label="Arifget home"
      className="group inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
    >
      {content}
    </Link>
  );
}
