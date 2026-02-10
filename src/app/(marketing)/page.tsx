import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { AudioDemos } from "@/components/sections/AudioDemos";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { UseCasesGrid } from "@/components/sections/UseCasesGrid";
import { KeyBenefits } from "@/components/sections/KeyBenefits";
import { StatsSection } from "@/components/sections/StatsSection";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <StatsSection />
      <ProblemSolution />
      <ServicesGrid />
      <AudioDemos />
      <HowItWorks />
      <UseCasesGrid />
      <KeyBenefits />
      <FAQ />
      <CTASection />
    </>
  );
}
