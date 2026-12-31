import {
  ArrowRight,
  Check,
  Compass,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import {
  ARIFGET_URLS,
  BASE_PATH,
  CLIENT_FEATURES,
  FREELANCER_FEATURES,
} from "@/lib/site";

function FeatureChecklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-surface-alt text-brand-primary ring-1 ring-inset ring-brand-primary/18"
          >
            <Check className="h-3 w-3" strokeWidth={2.6} />
          </span>
          <span className="text-[15.5px] leading-[1.55] text-brand-dark">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function AudiencesSection() {
  return (
    <>
      {/* SECTION A — FOR CLIENTS */}
      <section
        id="find-talent"
        aria-labelledby="clients-heading"
        className="relative border-t border-brand-border bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
            {/* Copy column */}
            <Reveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-surface px-3.5 py-1 text-[11.5px] font-semibold tracking-[0.08em] text-brand-dark uppercase">
                <Users className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                FOR CLIENTS
              </p>

              <h2
                id="clients-heading"
                className="mt-5 font-display text-[clamp(1.95rem,3.4vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.03em] text-brand-dark"
              >
                Find the right talent for every project.
              </h2>

              <p className="mt-4 text-[16.5px] leading-[1.68] text-brand-text-secondary">
                From individual specialists to creative professionals, discover
                the people who can help turn your ideas into reality.
              </p>

              <FeatureChecklist items={CLIENT_FEATURES} />

              <div className="mt-9">
                <ButtonLink href={ARIFGET_URLS.clientSignup} variant="primary" size="md">
                  <span>Find Freelancers</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </Reveal>

            {/* Visual column */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="relative mx-auto max-w-[660px] lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[32px] bg-gradient-to-br from-brand-primary/[0.06] via-transparent to-brand-accent/[0.08] blur-xl"
                />
                <div className="relative overflow-hidden rounded-[26px] border border-brand-border bg-brand-surface p-2 shadow-[0_20px_50px_-24px_rgba(16,24,40,0.14)] sm:p-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-brand-surface-alt">
                    <Image
                      src={`${BASE_PATH}/images/for-clients.jpg`}
                      alt="Two professionals collaborating over a laptop in a bright minimalist studio"
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-dark/35 via-brand-dark/10 to-transparent"
                    />

                    {/* Subtle overlaid capabilities glass card */}
                    <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/50 bg-white/92 p-3.5 shadow-[0_12px_28px_-12px_rgba(16,24,40,0.22)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[330px] sm:p-4">
                      <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.06em] text-brand-primary uppercase">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Multidisciplinary Expertise</span>
                      </div>
                      <p className="mt-1.5 text-balance font-display text-[14.5px] font-semibold leading-[1.35] text-brand-dark">
                        Connect across the skills your vision calls for
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {["Design", "Development", "Strategy", "Content"].map(
                          (tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-brand-border bg-brand-surface px-2 py-0.5 text-[11px] font-medium text-brand-text-muted"
                            >
                              {tag}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION B — FOR FREELANCERS */}
      <section
        id="find-work"
        aria-labelledby="freelancers-heading"
        className="relative border-y border-brand-border bg-brand-surface/85 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
            {/* Visual column (first on desktop, second on mobile) */}
            <Reveal delay={0.08} className="order-2 lg:order-1 lg:col-span-7">
              <div className="relative mx-auto max-w-[660px] lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[32px] bg-gradient-to-tr from-brand-accent/[0.1] via-transparent to-brand-primary/[0.06] blur-xl"
                />
                <div className="relative overflow-hidden rounded-[26px] border border-brand-border bg-white p-2 shadow-[0_20px_50px_-24px_rgba(16,24,40,0.14)] sm:p-2.5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-brand-surface">
                    <Image
                      src={`${BASE_PATH}/images/for-freelancers.jpg`}
                      alt="Independent freelancer focused on a laptop at a sunlit minimalist desk"
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-dark/35 via-brand-dark/10 to-transparent"
                    />

                    {/* Subtle overlaid opportunity preview card */}
                    <div className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/50 bg-white/92 p-3.5 shadow-[0_12px_28px_-12px_rgba(16,24,40,0.22)] backdrop-blur-md sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-[330px] sm:p-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-brand-primary uppercase">
                          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                          Professional Presence
                        </span>
                        <Sparkles className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                      </div>
                      <p className="mt-1.5 text-balance font-display text-[14.5px] font-semibold leading-[1.35] text-brand-dark">
                        Present your craft and meet the right projects
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {["Portfolio", "Skills", "Remote Work"].map((chip) => (
                          <span
                            key={chip}
                            className="rounded-md border border-brand-primary/15 bg-brand-surface-alt px-2 py-0.5 text-[11px] font-medium text-brand-primary"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Copy column */}
            <Reveal className="order-1 lg:order-2 lg:col-span-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-primary/18 bg-brand-surface-alt px-3.5 py-1 text-[11.5px] font-semibold tracking-[0.08em] text-brand-primary uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                FOR FREELANCERS
              </p>

              <h2
                id="freelancers-heading"
                className="mt-5 font-display text-[clamp(1.95rem,3.4vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.03em] text-brand-dark"
              >
                Your skills deserve great opportunities.
              </h2>

              <p className="mt-4 text-[16.5px] leading-[1.68] text-brand-text-secondary">
                Showcase what you do best, explore new projects, and connect
                with clients looking for your expertise.
              </p>

              <FeatureChecklist items={FREELANCER_FEATURES} />

              <div className="mt-9">
                <ButtonLink
                  href={ARIFGET_URLS.jobs}
                  variant="primary"
                  size="md"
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
        </div>
      </section>
    </>
  );
}
