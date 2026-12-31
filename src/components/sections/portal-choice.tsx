import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/sections/footer";
import { Navbar } from "@/components/sections/navbar";

export interface PortalOption {
  id: "freelancer" | "client";
  badge: string;
  title: string;
  description: string;
  domain: string;
  ctaLabel: string;
  href: string;
  highlighted?: boolean;
  secondaryLink?: {
    label: string;
    href: string;
  };
}

interface PortalChoicePageProps {
  eyebrow: string;
  title: string;
  description: string;
  options: PortalOption[];
  switchPrompt: string;
  switchLabel: string;
  switchHref: string;
}

export function PortalChoicePage({
  eyebrow,
  title,
  description,
  options,
  switchPrompt,
  switchLabel,
  switchHref,
}: PortalChoicePageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="relative flex flex-1 items-center overflow-x-clip bg-brand-surface/55 py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="bg-hero-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_38%,#000_20%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-brand-accent/12 blur-[110px]"
        />

        <div className="relative mx-auto w-full max-w-4xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-primary/18 bg-brand-surface-alt px-3.5 py-1 text-[11px] font-semibold tracking-[0.08em] text-brand-primary uppercase">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-primary"
              />
              {eyebrow}
            </p>
            <h1 className="mt-5 font-display text-[clamp(2rem,4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-brand-dark">
              {title}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.68] text-brand-text-secondary sm:text-[17px]">
              {description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {options.map((option) => {
              const isFreelancer = option.id === "freelancer";
              const Icon = isFreelancer ? BriefcaseBusiness : Building2;
              const isHighlighted = Boolean(option.highlighted);

              return (
                <article
                  key={option.id}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white p-7 shadow-[0_1px_3px_rgba(16,24,40,0.04),0_16px_38px_-22px_rgba(16,24,40,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(16,24,40,0.06),0_24px_48px_-22px_rgba(49,87,232,0.18)] sm:p-8 ${
                    isHighlighted
                      ? "border-brand-primary/50 ring-1 ring-brand-primary/15"
                      : "border-brand-border hover:border-brand-border-strong"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${
                      isFreelancer
                        ? "bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary/60"
                        : "bg-gradient-to-r from-brand-dark via-brand-dark-muted to-brand-primary/70"
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                        isFreelancer
                          ? "bg-brand-primary text-white shadow-[0_6px_16px_-6px_rgba(49,87,232,0.5)]"
                          : "bg-brand-dark text-white shadow-[0_6px_16px_-6px_rgba(16,24,40,0.4)]"
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>

                    <span className="rounded-full border border-brand-border bg-brand-surface px-3 py-1 text-[11.5px] font-medium text-brand-text-secondary">
                      {option.domain}
                    </span>
                  </div>

                  <p className="mt-6 text-[11px] font-semibold tracking-[0.08em] text-brand-primary uppercase">
                    {option.badge}
                  </p>
                  <h2 className="mt-2 font-display text-[22px] font-bold tracking-[-0.025em] text-brand-dark">
                    {option.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-[15px] leading-[1.65] text-brand-text-secondary">
                    {option.description}
                  </p>

                  <div className="mt-7 flex flex-col gap-3">
                    <a
                      href={option.href}
                      className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-[11px] px-5 text-[14.5px] font-medium tracking-[-0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
                        isFreelancer
                          ? "bg-brand-primary text-white shadow-[0_1px_2px_rgba(16,24,40,0.08),0_6px_16px_-6px_rgba(49,87,232,0.45)] hover:bg-brand-primary-hover"
                          : "bg-brand-dark text-white shadow-[0_1px_2px_rgba(16,24,40,0.12),0_6px_16px_-6px_rgba(16,24,40,0.35)] hover:bg-brand-dark-muted"
                      }`}
                    >
                      <span>{option.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>

                    {option.secondaryLink ? (
                      <a
                        href={option.secondaryLink.href}
                        className="inline-flex items-center justify-center gap-1.5 text-[13.5px] font-medium text-brand-text-secondary transition-colors hover:text-brand-primary"
                      >
                        <span>{option.secondaryLink.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-border bg-white/90 px-5 py-4 text-[13.5px] text-brand-text-secondary shadow-[0_1px_2px_rgba(16,24,40,0.03)] sm:flex-row">
            <div className="flex items-center gap-2.5 text-center sm:text-left">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-brand-primary"
                aria-hidden="true"
              />
              <span>
                You&apos;ll authenticate directly on the official{" "}
                <strong className="font-semibold text-brand-dark">arifget.com</strong>{" "}
                or{" "}
                <strong className="font-semibold text-brand-dark">
                  seller.arifget.com
                </strong>{" "}
                domain.
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span>{switchPrompt}</span>
              <Link
                href={switchHref}
                className="font-semibold text-brand-primary transition-colors hover:text-brand-primary-hover"
              >
                {switchLabel}
              </Link>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-text-secondary transition-colors hover:text-brand-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Arifget Home</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
