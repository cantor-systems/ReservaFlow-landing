import React from 'react';
import { Minus, Check } from 'lucide-react';

const PROBLEM_POINTS = [
  'Conversaciones dispersas en WhatsApp.',
  'Confusión con los horarios.',
  'Información en diferentes lugares.',
  'Dificultad para coordinar al personal.',
] as const;

const SOLUTION_POINTS = [
  'Una agenda centralizada.',
  'Horarios mejor organizados.',
  'Información en un mismo lugar.',
  'Mayor claridad sobre tu equipo.',
] as const;

export const CurrentProblem: React.FC = () => {
  return (
    <section className="py-12 sm:py-14 lg:py-16 bg-rf-background border-b border-rf-border font-rf-sans text-rf-foreground">
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-8 sm:mb-10 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
            EL RETO DE TODOS LOS DÍAS
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.02em] leading-tight text-rf-foreground text-balance">
            Tu negocio debería ser fácil de administrar.
          </h2>
          <p className="text-base text-rf-muted-foreground leading-relaxed">
            Cuando las citas, los horarios y la información de tus clientes están dispersos, organizar tu operación se vuelve más complicado de lo necesario.
          </p>
        </div>

        {/* Problem vs Solution Editorial Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {/* Left Panel — Sin un sistema organizado */}
          <div className="bg-rf-surface-subtle border border-rf-border rounded-rf-module p-6 sm:p-7 flex flex-col">
            <div className="pb-4 mb-5 border-b border-rf-border">
              <h3 className="text-lg sm:text-xl font-semibold text-rf-foreground leading-snug">
                Sin un sistema organizado
              </h3>
              <p className="text-xs sm:text-sm text-rf-foreground/75 mt-1">
                Seguimiento manual en distintos canales
              </p>
            </div>

            <ul className="space-y-3.5">
              {PROBLEM_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rf-surface border border-rf-border flex items-center justify-center shrink-0 mt-0.5">
                    <Minus
                      className="w-3.5 h-3.5 text-rf-muted-foreground"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-sm sm:text-[15px] font-medium text-rf-foreground leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Panel — Con ReservaFlow */}
          <div className="bg-rf-surface-dark text-rf-primary-foreground border border-white/10 rounded-rf-module p-6 sm:p-7 flex flex-col">
            <div className="pb-4 mb-5 border-b border-white/10 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-rf-primary-foreground leading-snug">
                  Con ReservaFlow
                </h3>
                <p className="text-xs sm:text-sm text-rf-surface-subtle/80 mt-1">
                  Operación diaria centralizada
                </p>
              </div>
              <span
                className="w-2.5 h-2.5 rounded-full bg-rf-accent shrink-0 mt-2"
                aria-hidden="true"
              />
            </div>

            <ul className="space-y-3.5">
              {SOLUTION_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check
                      className="w-3.5 h-3.5 text-rf-accent"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-sm sm:text-[15px] font-medium text-rf-primary-foreground leading-snug">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

