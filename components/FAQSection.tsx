"use client";

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    id: 'negocios',
    question: '¿Para qué tipo de negocios está diseñado ReservaFlow?',
    answer:
      'Está orientado a negocios que trabajan mediante citas, como peluquerías, estéticas, barberías, consultorios dentales y clínicas de fisioterapia.',
  },
  {
    id: 'conocimientos-tecnicos',
    question: '¿Necesito conocimientos técnicos para utilizarlo?',
    answer:
      'ReservaFlow está diseñado para facilitar la organización cotidiana de negocios de servicios mediante una interfaz clara y organizada.',
  },
  {
    id: 'que-organizar',
    question: '¿Qué puedo organizar con ReservaFlow?',
    answer:
      'Puedes centralizar la organización de tus citas, clientes, colaboradores y servicios en una misma plataforma.',
  },
  {
    id: 'conocer-antes',
    question: '¿Puedo conocer la plataforma antes de contratar?',
    answer:
      'Sí. Puedes solicitar una demostración personalizada para conocer su funcionamiento y evaluar cómo puede adaptarse a tu negocio.',
  },
  {
    id: 'como-comenzar',
    question: '¿Cómo puedo comenzar a utilizar ReservaFlow?',
    answer:
      'Solicita una demostración para conocer la plataforma y las opciones disponibles para tu negocio.',
  },
] as const;

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="py-12 sm:py-14 lg:py-16 bg-rf-surface font-rf-sans text-rf-foreground"
    >
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Editorial Header */}
          <div className="lg:col-span-4 space-y-2.5 text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
              PREGUNTAS FRECUENTES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] leading-tight text-rf-foreground">
              Resolvemos tus dudas.
            </h2>
            <p className="text-sm sm:text-base text-rf-muted-foreground leading-relaxed">
              Conoce un poco más sobre ReservaFlow antes de comenzar.
            </p>
          </div>

          {/* Right Compact Editorial Accordion */}
          <div className="lg:col-span-8 divide-y divide-rf-border border-y border-rf-border">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const contentId = `faq-content-${faq.id}`;
              const buttonId = `faq-button-${faq.id}`;

              return (
                <div key={faq.id}>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggleFAQ(idx)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    className="w-full min-h-rf-touch py-4 sm:py-5 flex items-center justify-between text-left gap-4 hover:text-rf-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2 rounded-rf-control"
                  >
                    <span className="text-sm sm:text-base font-semibold text-rf-foreground leading-snug">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full border border-rf-border bg-rf-surface-subtle text-rf-primary flex items-center justify-center shrink-0"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" strokeWidth={2} />
                      ) : (
                        <Plus className="w-4 h-4" strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={contentId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-5 pr-10 text-sm sm:text-[15px] text-rf-muted-foreground leading-relaxed"
                    >
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
