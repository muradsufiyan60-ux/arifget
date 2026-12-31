import { ArrowRight, BriefcaseBusiness, Building2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import {
  ARIFGET_URLS,
  CLIENT_STEPS,
  FREELANCER_STEPS,
  type JourneyStep,
} from "@/lib/site";

interface JourneyCardProps {
  badge: string;
  title: string;
  subtitle: string;
  steps: JourneyStep[];
  ctaLabel: string;
  ctaHref: string;
  accent: "navy" | "blue";
  icon: typeof Building2;
}

function JourneyCard({
  badge,
  title,
  subtitle,
  steps,
  ctaLabel,
  ctaHref,
  accent,
  icon: Icon,
}: JourneyCardProps) {
  const isBlue = accent === "blue";

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-white p-7 shadow-[0_1px_3px_rgba(16,24,40,0.04),0_12px_32px_-20px_rgba(16,24,40,0.1)] transition-all duration-300 hover:border-brand-border-strong hover:shadow-[0_4px_12px_rgba(16,24,40,0.05),0_24px_44px_-22px_rgba(49,87,232,0.16)] sm:p-9 lg:p-10">
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 ${
          isBlue
            ? "bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary/60"
            : "bg-gradient-to-r from-brand-dark via-brand-dark-muted to-brand-primary/70"
        }`}
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase ${
              isBlue
                ? "bg-brand-surface-alt text-brand-primary ring-1 ring-inset ring-brand-primary/15"
                : "bg-brand-surface text-brand-dark ring-1 ring-inset ring-brand-border"
            }`}
          >
            {badge}
          </span>
          <h3 className="mt-4 font-display text-[24px] font-bold tracking-[-0.025em] text-brand-dark sm:text-[26px]">
            {title}
          </h3>
          <p className="mt-1.5 text-[15px] leading-[1.55] text-brand-text-secondary">
            {subtitle}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
            isBlue
              ? "bg-brand-primary text-white shadow-[0_6px_16px_-6px_rgba(49,87,232,0.5)]"
              : "bg-brand-dark text-white shadow-[0_6px_16px_-6px_rgba(16,24,40,0.4)]"
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.9} />
        </span>
      </div>

      <ol className="relative mt-9 flex-1 space-y-6">
        <div
          aria-hidden="true"
          className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-brand-border via-brand-primary/25 to-brand-border"
        />
        {steps.map((step) => (
          <li key={step.number} className="group/step relative flex items-start gap-4">
            <span
              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-display text-[13px] font-bold tracking-[0.02em] transition-colors duration-200 ${
                isBlue
                  ? "border-brand-primary/20 bg-white text-brand-primary group-hover/step:border-brand-primary group-hover/step:bg-brand-primary group-hover/step:text-white"
                  : "border-brand-border-strong bg-white text-brand-dark group-hover/step:border-brand-dark group-hover/step:bg-brand-dark group-hover/step:text-white"
              }`}
            >
              {step.number}
            </span>
            <div className="pt-0.5">
              <h4 className="font-display text-[16.5px] font-semibold tracking-[-0.015em] text-brand-dark">
                {step.title}
              </h4>
              <p className="mt-1 text-[14.5px] leading-[1.55] text-brand-text-secondary">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-9 border-t border-brand-border pt-6">
        <a
          href={ctaHref}
          className={`group/link inline-flex items-center gap-2 text-[14.5px] font-semibold transition-colors ${
            isBlue
              ? "text-brand-primary hover:text-brand-primary-hover"
              : "text-brand-dark hover:text-brand-primary"
          }`}
        >
          <span>{ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-surface-alt/80 px-3.5 py-1 text-[11.5px] font-semibold tracking-[0.08em] text-brand-primary uppercase">
            GETTING STARTED
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-brand-dark"
          >
            Simple connections. Meaningful results.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-brand-text-secondary sm:text-[17.5px]">
            A clear, focused path whether you&apos;re hiring for a project or
            ready for your next opportunity.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          <Reveal delay={0.04} className="h-full">
            <JourneyCard
              badge="FOR CLIENTS"
              title="Hire with clarity"
              subtitle="Four straightforward steps to move your project from idea to execution."
              steps={CLIENT_STEPS}
              ctaLabel="Find Freelancers"
              ctaHref={ARIFGET_URLS.clientSignup}
              accent="navy"
              icon={Building2}
            />
          </Reveal>
          <Reveal delay={0.12} className="h-full">
            <JourneyCard
              badge="FOR FREELANCERS"
              title="Start your next chapter"
              subtitle="Build a strong professional presence and connect with work that fits your craft."
              steps={FREELANCER_STEPS}
              ctaLabel="Find Work"
              ctaHref={ARIFGET_URLS.freelancerSignup}
              accent="blue"
              icon={BriefcaseBusiness}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
