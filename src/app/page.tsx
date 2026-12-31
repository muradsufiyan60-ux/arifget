import { AudiencesSection } from "@/components/sections/audiences";
import { BenefitsSection } from "@/components/sections/benefits";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { Navbar } from "@/components/sections/navbar";
import { ValueStrip } from "@/components/sections/value-strip";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <ValueStrip />
        <BenefitsSection />
        <AudiencesSection />
        <HowItWorksSection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
