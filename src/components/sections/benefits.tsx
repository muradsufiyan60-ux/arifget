import {
  BriefcaseBusiness,
  Handshake,
  TrendingUp,
  UserSearch,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { BENEFITS, type BenefitItem } from "@/lib/site";

const BENEFIT_ICONS: Record<BenefitItem["icon"], typeof UserSearch> = {
  UserSearch,
  BriefcaseBusiness,
  Handshake,
  TrendingUp,
};

export function BenefitsSection() {
  return (
    <section
      id="about"
      aria-labelledby="benefits-heading"
      className="relative bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-primary/15 bg-brand-surface-alt/80 px-3.5 py-1 text-[11.5px] font-semibold tracking-[0.08em] text-brand-primary uppercase">
            WHY ARIFGET
          </p>
          <h2
            id="benefits-heading"
            className="mt-5 font-display text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-brand-dark"
          >
            A better way to work together.
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.65] text-brand-text-secondary sm:text-[17.5px]">
            Whether you&apos;re building a business or building your career,
            Arifget helps you take the next step.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {BENEFITS.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[benefit.icon];
            return (
              <Reveal key={benefit.id} delay={index * 0.06} className="h-full">
                <article className="group relative flex h-full flex-col rounded-2xl border border-brand-border bg-white p-6 shadow-[0_1px_2px_rgba(16,24,40,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-[0_6px_16px_rgba(16,24,40,0.05),0_20px_38px_-18px_rgba(49,87,232,0.18)] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-brand-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-surface-alt text-brand-primary ring-1 ring-inset ring-brand-primary/12 transition-all duration-300 group-hover:bg-brand-primary group-hover:text-white group-hover:shadow-[0_6px_14px_-4px_rgba(49,87,232,0.45)]"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-6 font-display text-[18.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-brand-dark">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-brand-text-secondary">
                    {benefit.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
