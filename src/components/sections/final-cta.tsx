import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { ARIFGET_URLS } from "@/lib/site";

export function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-brand-dark py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural grid & ambient brand blue lighting */}
      <div
        aria-hidden="true"
        className="bg-dark-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_25%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-brand-primary/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 right-[12%] h-[280px] w-[420px] rounded-full bg-brand-accent/20 blur-[100px]"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11.5px] font-semibold tracking-[0.08em] text-brand-accent uppercase backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            START WITH ARIFGET
          </p>

          <h2
            id="final-cta-heading"
            className="mx-auto mt-6 max-w-3xl font-display text-[clamp(2.1rem,4.4vw,3.35rem)] font-bold leading-[1.09] tracking-[-0.035em] text-white"
          >
            Great opportunities start with one connection.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-[1.65] text-white/75 sm:text-[18px]">
            Join a platform designed to bring talented people and ambitious
            businesses together.
          </p>

          <div className="mt-9 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center">
            <ButtonLink href={ARIFGET_URLS.clientSignup} variant="on-dark" size="lg">
              <span>Find Freelancers</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink
              href={ARIFGET_URLS.freelancerSignup}
              variant="outline-dark"
              size="lg"
            >
              <span>Find Work</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
