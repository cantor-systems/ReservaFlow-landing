"use client";

import React, { createContext, useContext, useState } from 'react';
import { DemoModal } from './DemoModal';
import { DemoCTASource, trackDemoCTAClick, trackDemoFormOpen } from '@/lib/analytics';

interface DemoModalContextType {
  openDemoModal: (source: DemoCTASource) => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextType | undefined>(undefined);

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openDemoModal = (source: DemoCTASource) => {
    // Fire both CTA-click and modal-open events in one place.
    // No other component should call sendGAEvent for these two events.
    trackDemoCTAClick(source);
    trackDemoFormOpen(source);
    setIsOpen(true);
  };

  return (
    <DemoModalContext.Provider
      value={{
        openDemoModal,
        closeDemoModal: () => setIsOpen(false),
      }}
    >
      {children}
      <DemoModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  const context = useContext(DemoModalContext);
  if (context === undefined) {
    throw new Error('useDemoModal must be used within a DemoModalProvider');
  }
  return context;
}
