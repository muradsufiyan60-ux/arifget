import { ArrowUpRight, Globe, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { VALUE_PILLARS } from "@/lib/site";

const PILLAR_ICONS = {
  Sparkles,
  Globe,
  ArrowUpRight,
} as const;

export function ValueStrip() {
  return (
    <section
      aria-labelledby="value-strip-heading"
      className="relative border-y border-brand-border bg-brand-surface/75"
    >
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        <Reveal className="flex flex-col items-center gap-7 lg:flex-row lg:justify-between lg:gap-10">
          <h2
            id="value-strip-heading"
            className="text-center text-[14px] font-semibold tracking-[-0.01em] text-brand-text-secondary sm:text-[15px] lg:max-w-[260px] lg:text-left"
          >
            Built for people who make great work happen.
          </h2>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 lg:w-auto lg:flex-1 lg:justify-items-end">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.id}
                  className="flex items-center justify-center gap-3 rounded-xl border border-brand-border/90 bg-white px-4 py-3 shadow-[0_1px_2px_rgba(16,24,40,0.03)] sm:justify-start lg:w-full lg:max-w-[280px]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-surface-alt text-brand-primary ring-1 ring-inset ring-brand-primary/10"
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <span className="text-[14px] font-semibold tracking-[-0.01em] text-brand-dark">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
