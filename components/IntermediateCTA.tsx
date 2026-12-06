"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useDemoModal } from './DemoModalContext';

export const IntermediateCTA: React.FC = () => {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="py-12 sm:py-14 lg:py-16 bg-rf-surface-dark text-rf-primary-foreground font-rf-sans border-b border-white/10">
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10">
          {/* Left Editorial Message */}
          <div className="max-w-2xl space-y-2.5 text-left">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-rf-accent">
              <span
                className="w-1.5 h-1.5 rounded-full bg-rf-accent shrink-0"
                aria-hidden="true"
              />
              <span>DESCUBRE RESERVAFLOW</span>
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-[2.125rem] font-bold tracking-[-0.02em] leading-tight text-rf-primary-foreground text-balance">
              Dedica más tiempo a tus clientes y menos a organizar tus citas.
            </h2>

            <p className="text-base text-rf-surface-subtle/85 leading-relaxed">
              Conoce cómo ReservaFlow puede ayudarte a simplificar la administración de tu negocio.
            </p>
          </div>

          {/* Right Conversion Action */}
          <div className="shrink-0 flex flex-col items-stretch lg:items-end gap-2">
            <button
              type="button"
              onClick={() => openDemoModal('intermediate_cta')}
              className="group w-full lg:w-auto inline-flex items-center justify-center gap-2 min-h-rf-touch px-6 py-3 bg-rf-primary text-rf-primary-foreground text-sm sm:text-[15px] font-semibold rounded-rf-control hover:opacity-90 active:opacity-95 transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
            >
              <span>Solicitar demostración</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </button>
            <p className="text-xs sm:text-sm text-rf-surface-subtle/75 text-center lg:text-right">
              Personalizada y sin compromiso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
