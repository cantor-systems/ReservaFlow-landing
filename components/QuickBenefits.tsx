import React from 'react';
import { Layers, SlidersHorizontal, Users, HeartHandshake } from 'lucide-react';

const BENEFITS = [
  {
    icon: Layers,
    title: 'Menos desorden',
    description: 'Organiza tus citas.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Mayor control',
    description: 'Centraliza tu operación.',
  },
  {
    icon: Users,
    title: 'Mejor coordinación',
    description: 'Organiza a tu equipo.',
  },
  {
    icon: HeartHandshake,
    title: 'Mejor atención',
    description: 'Simplifica la experiencia de tus clientes.',
  },
] as const;

export const QuickBenefits: React.FC = () => {
  return (
    <section
      id="beneficios"
      aria-label="Beneficios principales"
      className="py-6 sm:py-8 lg:py-9 bg-rf-surface border-b border-rf-border font-rf-sans text-rf-foreground"
    >
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-5 lg:gap-0 lg:divide-x lg:divide-rf-border">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="flex items-start gap-3 lg:px-6 lg:first:pl-0 lg:last:pr-0 min-w-0"
              >
                <Icon
                  className="w-5 h-5 text-rf-primary shrink-0 mt-0.5"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm sm:text-[15px] font-semibold text-rf-foreground leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs sm:text-sm text-rf-muted-foreground leading-snug mt-0.5">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

