import { HeroSection } from '@/components/HeroSection';
import { QuickBenefits } from '@/components/QuickBenefits';
import { CurrentProblem } from '@/components/CurrentProblem';
import { CoreFeatures } from '@/components/CoreFeatures';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { FourStepProcess } from '@/components/FourStepProcess';
import { SolutionExplorer } from '@/components/SolutionExplorer';
import { IntermediateCTA } from '@/components/IntermediateCTA';
import { FAQSection } from '@/components/FAQSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickBenefits />
      <CurrentProblem />
      <CoreFeatures />
      <HowItWorksSection />
      <FourStepProcess />
      <SolutionExplorer />
      <IntermediateCTA />
      <FAQSection />
    </>
  );
}
