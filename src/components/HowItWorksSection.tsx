import React from 'react';
import { InteractiveFlowDemonstration } from './InteractiveFlowDemonstration';

export const HowItWorksSection: React.FC = () => {
  return (
    <section id="como-funciona" className="py-16 md:py-20 bg-white border-b border-[#dee5f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#1660ff] bg-[#edf3ff] border border-[#dee5f4] px-3.5 py-1 rounded-full">
            CÓMO FUNCIONA
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight">
            ReservaFlow en acción
          </h2>
          <p className="text-base sm:text-lg text-[#344054] font-medium">
            Una plataforma para organizar citas, clientes y equipo en tiempo real.
          </p>
        </div>

        {/* Central Interactive Flow Demonstration */}
        <div className="max-w-6xl mx-auto">
          <InteractiveFlowDemonstration />
        </div>

      </div>
    </section>
  );
};


