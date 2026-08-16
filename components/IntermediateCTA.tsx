"use client";

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useDemoModal } from './DemoModalContext';

export const IntermediateCTA: React.FC = () => {
  const { openDemoModal } = useDemoModal();
  return (
    <section className="py-14 sm:py-16 bg-[#061250] text-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1660ff]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          
          {/* Left Text Block */}
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#1660ff]/20 border border-[#1660ff]/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-blue-200">
              <Sparkles className="w-3.5 h-3.5 text-[#1660ff]" />
              <span>Demostración Personalizada en Vivo</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Descubre cómo se vería tu negocio con toda la operación organizada.
            </h2>

            <p className="text-base sm:text-lg text-blue-100/90 font-medium">
              Una demostración breve y sin compromiso.
            </p>
          </div>

          {/* Right Button */}
          <div className="shrink-0 w-full lg:w-auto">
            <button
              onClick={() => openDemoModal('intermediate_cta')}
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 bg-[#1660ff] hover:bg-[#0c4edf] text-white font-bold text-base px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-2xl focus:outline-hidden focus:ring-2 focus:ring-white cursor-pointer"
            >
              <span>Solicitar demostración</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
