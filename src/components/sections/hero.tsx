import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Handshake,
  Palette,
  Search,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { BASE_PATH } from "@/lib/site";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle architectural background grid & soft blue ambient lighting */}
      <div
        aria-hidden="true"
        className="bg-hero-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_55%_28%,#000_20%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[4%] h-[520px] w-[520px] rounded-full bg-brand-accent/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] top-20 h-[360px] w-[360px] rounded-full bg-brand-primary/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN — Exact copy & dominant typographic hierarchy */}
          <div className="lg:col-span-6">
            <Reveal immediate y={14}>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/18 bg-brand-surface-alt/90 px-3.5 py-1.5 shadow-[0_1px_2px_rgba(49,87,232,0.06)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand-primary"
                />
                <span className="text-[11px] font-semibold tracking-[0.09em] text-brand-primary uppercase sm:text-[11.5px]">
                  YOUR NEXT OPPORTUNITY STARTS HERE
                </span>
              </div>
            </Reveal>

            <Reveal immediate delay={0.06} y={18}>
              <h1
                id="hero-heading"
                className="mt-6 font-display text-[clamp(2.55rem,5.2vw,4.15rem)] font-bold leading-[1.04] tracking-[-0.04em] text-brand-dark"
              >
                <span className="block">Find Work.</span>
                <span className="block">
                  Hire{" "}
                  <span className="text-brand-primary">Talent.</span>
                </span>
                <span className="block">
                  Grow{" "}
                  <span className="bg-gradient-to-r from-brand-primary to-brand-accent bg-clip-text text-transparent">
                    Together.
                  </span>
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.12} y={18}>
              <p className="mt-6 max-w-[540px] text-[16.5px] leading-[1.68] text-brand-text-secondary sm:text-[17.5px]">
                Arifget brings talented freelancers and ambitious businesses
                together. Discover exceptional talent, explore meaningful
                opportunities, and turn your ideas into successful projects — all
                in one place.
              </p>
            </Reveal>

            <Reveal immediate delay={0.18} y={16}>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5">
                <ButtonLink href="/#find-talent" variant="primary" size="lg">
                  <span>Find Freelancers</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
                <ButtonLink href="/#find-work" variant="secondary" size="lg">
                  <span>Find Work</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-brand-text-secondary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-dark"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal immediate delay={0.24} y={12}>
              <div className="mt-7 flex items-center gap-2.5 text-[14px] font-medium text-brand-text-secondary">
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-surface-alt text-brand-primary"
                >
                  <Sparkles className="h-3 w-3" strokeWidth={2.2} />
                </span>
                <span>One platform. Endless possibilities.</span>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN — SaaS Marketplace Interface Composition */}
          <div className="relative lg:col-span-6">
            <Reveal immediate delay={0.14} y={22}>
              <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none lg:py-8">
                {/* Soft decorative blue halo behind the product frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-brand-primary/[0.08] via-brand-accent/[0.08] to-transparent blur-2xl"
                />

                {/* Subtle decorative dot matrix accent */}
                <div
                  aria-hidden="true"
                  className="bg-subtle-dots pointer-events-none absolute -right-4 -top-4 hidden h-28 w-28 opacity-80 sm:block"
                />

                {/* Main Workspace Canvas Card */}
                <div className="relative overflow-hidden rounded-[26px] border border-brand-border bg-white p-2.5 shadow-[0_24px_60px_-24px_rgba(16,24,40,0.16),0_4px_12px_-4px_rgba(16,24,40,0.06)] sm:p-3">
                  {/* Minimal SaaS Window Chrome */}
                  <div className="flex items-center justify-between gap-3 rounded-t-[18px] border-b border-brand-border/80 bg-brand-surface/80 px-3.5 py-2.5 sm:px-4">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#DCE1EB]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#DCE1EB]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#DCE1EB]" />
                    </div>

                    <div className="hidden flex-1 items-center gap-2 rounded-lg border border-brand-border bg-white px-2.5 py-1 text-[11.5px] text-brand-text-secondary sm:flex sm:max-w-[210px]">
                      <Search className="h-3 w-3 shrink-0 text-brand-primary" aria-hidden="true" />
                      <span className="truncate">Search skills &amp; projects</span>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand-primary/15 bg-white px-2.5 py-1 text-[11px] font-medium text-brand-primary">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-brand-primary"
                      />
                      Workspace preview
                    </span>
                  </div>

                  {/* Editorial Hero Image inside Product Canvas */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-b-[18px] bg-brand-surface">
                    <Image
                      src={`${BASE_PATH}/images/hero-workspace.jpg`}
                      alt="Minimalist sunlit workspace with a modern laptop displaying abstract blue shapes"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover object-center"
                    />
                    {/* Gentle vignette along bottom edge so overlaid cards stay super crisp */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-dark/28 via-brand-dark/8 to-transparent"
                    />

                    {/* Subtle inline skill category bar anchored cleanly away from floating cards */}
                    <div className="pointer-events-none absolute bottom-3 right-3 hidden items-center gap-1.5 sm:flex lg:bottom-4 lg:right-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/92 px-2.5 py-1 text-[11px] font-medium text-brand-dark shadow-sm backdrop-blur-md">
                        <Handshake className="h-3 w-3 text-brand-primary" aria-hidden="true" />
                        Direct collaboration
                      </span>
                    </div>
                    <div className="pointer-events-none absolute left-3 top-3 hidden items-center gap-1.5 sm:flex lg:left-4 lg:top-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-brand-dark shadow-sm backdrop-blur-md">
                        <Palette className="h-3 w-3 text-brand-primary" aria-hidden="true" />
                        Design
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/90 px-2.5 py-1 text-[11px] font-medium text-brand-dark shadow-sm backdrop-blur-md">
                        <Code2 className="h-3 w-3 text-brand-primary" aria-hidden="true" />
                        Engineering
                      </span>
                    </div>
                  </div>
                </div>

                {/* Responsive floating cards wrapper: clean 2-col grid below md, overlapping canvas on md+ */}
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 md:contents">
                  {/* FLOATING CARD 1 — Freelancer Profile (illustrative preview, zero fake stats/ratings) */}
                  <div className="animate-float-slow relative z-10 rounded-2xl border border-brand-border/90 bg-white/96 p-4 shadow-[0_18px_40px_-14px_rgba(16,24,40,0.16),0_2px_6px_rgba(16,24,40,0.04)] backdrop-blur-md md:absolute md:-right-3 md:top-[76px] md:w-[232px] lg:-right-4 lg:top-[104px] xl:-right-7 xl:top-[108px] xl:w-[244px]">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent font-display text-[13px] font-bold text-white shadow-[0_4px_12px_-4px_rgba(49,87,232,0.5)]"
                      >
                        DM
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[13.5px] font-semibold text-brand-dark">
                          Daniel Morales
                        </p>
                        <p className="truncate text-[12px] text-brand-text-secondary">
                          Product Designer
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {["UI/UX", "Systems", "Web"].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-brand-border bg-brand-surface px-2 py-0.5 text-[11px] font-medium text-brand-text-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-brand-border/80 pt-2.5 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-brand-primary">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-brand-primary"
                        />
                        Open to projects
                      </span>
                      <span className="text-brand-text-secondary">Sample</span>
                    </div>
                  </div>

                  {/* FLOATING CARD 2 — Project Opportunity (illustrative preview, zero fake budgets/counts) */}
                  <div className="animate-float-delayed relative z-10 rounded-2xl border border-brand-border/90 bg-white/96 p-4 shadow-[0_18px_40px_-14px_rgba(16,24,40,0.16),0_2px_6px_rgba(16,24,40,0.04)] backdrop-blur-md md:absolute md:-bottom-5 md:-left-3 md:w-[248px] lg:-bottom-2 lg:-left-4 xl:-left-7 xl:w-[258px]">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-surface-alt text-brand-primary ring-1 ring-inset ring-brand-primary/15"
                      >
                        <BriefcaseBusiness className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold tracking-[0.04em] text-brand-primary uppercase">
                          Project Opportunity
                        </p>
                        <p className="mt-0.5 font-display text-[13.5px] font-semibold leading-[1.3] text-brand-dark">
                          Brand Identity &amp; Web Redesign
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-brand-surface px-2 py-0.5 text-[11px] font-medium text-brand-text-muted ring-1 ring-inset ring-brand-border">
                        Creative Direction
                      </span>
                      <span className="rounded-md bg-brand-surface px-2 py-0.5 text-[11px] font-medium text-brand-text-muted ring-1 ring-inset ring-brand-border">
                        Frontend
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-brand-border/80 pt-2.5">
                      <span className="text-[11px] text-brand-text-secondary">
                        Remote collaboration
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-brand-dark">
                        Explore
                        <ArrowRight className="h-3 w-3 text-brand-primary" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
