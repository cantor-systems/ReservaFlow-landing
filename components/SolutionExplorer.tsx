"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { solutionLinks } from '@/lib/solution-links';
import { DemoCTASource, trackSolutionExploreClick } from '@/lib/analytics';
import { useDemoModal } from './DemoModalContext';

interface SolutionScenario {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly demoUrl?: string;
  readonly modalSource?: DemoCTASource;
}

const SOLUTION_SCENARIOS: readonly SolutionScenario[] = [
  {
    id: 'peluqueria',
    title: 'Peluquerías y estéticas',
    description:
      'Organiza tus servicios, citas y especialistas en un mismo lugar.',
    imageSrc: '/images/solutions/reservaflow-solution-peluqueria.webp',
    imageAlt:
      'Estilista atendiendo a una clienta en una peluquería moderna y luminosa',
    modalSource: 'solution_peluqueria',
  },
  {
    id: 'barberia',
    title: 'Barberías',
    description:
      'Organiza los horarios de tus barberos y las citas de tus clientes.',
    imageSrc: '/images/solutions/reservaflow-solution-barberia.webp',
    imageAlt:
      'Barbero realizando un corte a un cliente en una barbería contemporánea',
    demoUrl: solutionLinks.barbershop,
  },
  {
    id: 'dental',
    title: 'Consultorios dentales',
    description:
      'Coordina las citas de tus pacientes y la disponibilidad de tus profesionales.',
    imageSrc: '/images/solutions/reservaflow-solution-dental.webp',
    imageAlt:
      'Odontóloga conversando con una paciente en un consultorio dental ordenado',
    modalSource: 'solution_dental',
  },
  {
    id: 'fisioterapia',
    title: 'Clínicas de fisioterapia',
    description:
      'Organiza tus sesiones, terapeutas y horarios de atención.',
    imageSrc: '/images/solutions/reservaflow-solution-fisioterapia.webp',
    imageAlt:
      'Fisioterapeuta guiando un ejercicio con banda elástica a una paciente en clínica',
    modalSource: 'solution_fisioterapia',
  },
];

function getPathname(rawUrl: string): string {
  try {
    return new URL(rawUrl, 'https://www.reservaflow.app').pathname;
  } catch {
    return rawUrl.split('?')[0].split('#')[0];
  }
}

export const SolutionExplorer: React.FC = () => {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      id="soluciones"
      className="py-12 sm:py-14 lg:py-16 bg-rf-surface-subtle border-b border-rf-border font-rf-sans text-rf-foreground"
    >
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-8 sm:mb-10 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
            SOLUCIONES POR TIPO DE NEGOCIO
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.02em] leading-tight text-rf-foreground text-balance">
            Una plataforma que se adapta a tu negocio.
          </h2>
          <p className="text-base text-rf-foreground/80 leading-relaxed">
            Cada negocio tiene su propia forma de trabajar. Descubre cómo ReservaFlow puede ayudarte a organizar tu operación.
          </p>
        </div>

        {/* Multisector Photographic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SOLUTION_SCENARIOS.map((scenario) => {
            const hasVerifiedDemo = Boolean(scenario.demoUrl);

            return (
              <article
                key={scenario.id}
                className="bg-rf-surface border border-rf-border rounded-rf-card overflow-hidden flex flex-col"
              >
                {/* 3:2 Editorial Photograph */}
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-rf-surface-subtle">
                  <Image
                    src={scenario.imageSrc}
                    alt={scenario.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                {/* Compact Content & Aligned CTA */}
                <div className="p-5 flex flex-1 flex-col">
                  <h3 className="text-base font-semibold text-rf-foreground leading-snug">
                    {scenario.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-rf-muted-foreground leading-relaxed">
                    {scenario.description}
                  </p>

                  <div className="mt-auto pt-4">
                    {hasVerifiedDemo && scenario.demoUrl ? (
                      <a
                        href={scenario.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Explorar demostración para ${scenario.title}`}
                        onClick={() =>
                          trackSolutionExploreClick(
                            'barbershop',
                            getPathname(scenario.demoUrl as string)
                          )
                        }
                        className="w-full inline-flex items-center justify-center gap-1.5 min-h-rf-touch px-4 py-2.5 rounded-rf-control bg-rf-primary text-rf-primary-foreground text-sm font-semibold hover:opacity-90 active:opacity-95 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
                      >
                        <span>Explorar demostración</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          openDemoModal(scenario.modalSource ?? 'intermediate_cta')
                        }
                        aria-label={`Solicitar demostración para ${scenario.title}`}
                        className="w-full inline-flex items-center justify-center gap-1.5 min-h-rf-touch px-4 py-2.5 rounded-rf-control bg-rf-surface text-rf-foreground border border-rf-border hover:border-rf-primary hover:text-rf-primary hover:bg-rf-surface-subtle text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
                      >
                        <span>Solicitar demostración</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
