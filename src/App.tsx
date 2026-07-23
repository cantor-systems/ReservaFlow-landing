import React, { useState, useEffect } from 'react';
import { ActivePage } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { QuickBenefits } from './components/QuickBenefits';
import { CurrentProblem } from './components/CurrentProblem';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FourStepProcess } from './components/FourStepProcess';
import { CoreFeatures } from './components/CoreFeatures';
import { IntermediateCTA } from './components/IntermediateCTA';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { DemoPage } from './components/DemoPage';
import { PrivacyPage } from './components/PrivacyPage';
import { TermsPage } from './components/TermsPage';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  // Sync state with browser location path
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/demo') {
        setActivePage('demo');
      } else if (path === '/privacidad') {
        setActivePage('privacidad');
      } else if (path === '/terminos') {
        setActivePage('terminos');
      } else {
        setActivePage('home');
      }
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);

    let path = '/';
    if (page === 'demo') path = '/demo';
    else if (page === 'privacidad') path = '/privacidad';
    else if (page === 'terminos') path = '/terminos';

    window.history.pushState({}, '', path);

    if (page === 'home') {
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#172452] flex flex-col font-['Inter',sans-serif]">
      {/* Header (fixed across all pages) */}
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
      />

      {/* Main Content according to active page */}
      <main className="grow">
        {activePage === 'home' && (
          <>
            <HeroSection
              onOpenDemoModal={() => setIsDemoModalOpen(true)}
              onNavigateToHowItWorks={() => handleNavigate('home', 'como-funciona')}
            />
            <QuickBenefits />
            <CurrentProblem />
            <HowItWorksSection />
            <FourStepProcess />
            <CoreFeatures />
            <IntermediateCTA onOpenDemoModal={() => setIsDemoModalOpen(true)} />
            <FAQSection />
          </>
        )}

        {activePage === 'demo' && <DemoPage onNavigate={handleNavigate} />}
        {activePage === 'privacidad' && <PrivacyPage onNavigate={handleNavigate} />}
        {activePage === 'terminos' && <TermsPage onNavigate={handleNavigate} />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
      />

      {/* Global Demo Request Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
}
