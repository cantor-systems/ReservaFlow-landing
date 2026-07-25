import { HeroSection } from '@/components/HeroSection';
import { QuickBenefits } from '@/components/QuickBenefits';
import { CurrentProblem } from '@/components/CurrentProblem';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { FourStepProcess } from '@/components/FourStepProcess';
import { CoreFeatures } from '@/components/CoreFeatures';
import { IntermediateCTA } from '@/components/IntermediateCTA';
import { SolutionExplorer } from '@/components/SolutionExplorer';
import { FAQSection } from '@/components/FAQSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickBenefits />
      <CurrentProblem />
      <HowItWorksSection />
      <FourStepProcess />
      <CoreFeatures />
      <IntermediateCTA />
      <SolutionExplorer />
      <FAQSection />
    </>
  );
}
