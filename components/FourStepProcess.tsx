import React from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Configura tu negocio.',
    description: 'Define tus servicios, horarios y colaboradores.',
  },
  {
    number: '02',
    title: 'Registra tus citas.',
    description: 'Organiza las reservas en una agenda centralizada.',
  },
  {
    number: '03',
    title: 'Coordina a tu equipo.',
    description: 'Distribuye las citas entre tus colaboradores.',
  },
  {
    number: '04',
    title: 'Mantén el control.',
    description: 'Consulta la información de tu operación desde ReservaFlow.',
  },
] as const;

export const FourStepProcess: React.FC = () => {
  return (
    <section className="py-10 sm:py-12 lg:py-14 bg-rf-surface border-b border-rf-border font-rf-sans text-rf-foreground">
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
            EMPIEZA CON RESERVAFLOW
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight text-rf-foreground text-balance">
            Empieza a organizar tu negocio en cuatro pasos.
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="pt-4 border-t border-rf-border min-w-0"
            >
              <span className="block text-2xl font-bold tracking-tight text-rf-primary tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-2 text-base font-semibold text-rf-foreground leading-snug">
                {step.title}
              </h3>
              <p className="mt-1 text-sm text-rf-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

