import React from 'react';
import { InteractiveFlowDemonstration } from './InteractiveFlowDemonstration';

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="como-funciona"
      className="py-14 sm:py-16 lg:py-20 bg-rf-surface-subtle border-b border-rf-border font-rf-sans text-rf-foreground"
    >
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        {/* Block 1 — Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-rf-surface border border-rf-border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
            <span
              className="w-1.5 h-1.5 rounded-full bg-rf-accent shrink-0"
              aria-hidden="true"
            />
            <span>CONOCE RESERVAFLOW</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-tight text-rf-foreground text-balance">
            Así de fácil es organizar tus citas.
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-rf-foreground/80">
            Explora cómo una reserva puede reflejarse en una agenda organizada, con tus servicios, clientes y colaboradores en un mismo lugar.
          </p>

          <p className="text-sm font-medium text-rf-primary">
            Prueba esta demostración interactiva sin necesidad de registrarte.
          </p>
        </div>

        {/* Blocks 2, 3 & 4 — Multisector Selector, Interactive Simulator & Disclaimer */}
        <InteractiveFlowDemonstration />
      </div>
    </section>
  );
};


