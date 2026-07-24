"use client";

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: '¿ReservaFlow funciona sólo para barberías?',
      answer:
        'No. Está diseñado para cualquier negocio por citas: salones de belleza, estética, spas, estudios de uñas y servicios profesionales.',
    },
    {
      question: '¿Necesito conocimientos técnicos?',
      answer:
        'Para nada. La plataforma es intuitiva y fácil de usar. Puedes configurarla en pocos minutos desde teléfono, tablet o computadora.',
    },
    {
      question: '¿Mis clientes podrán reservar en línea?',
      answer:
        'Sí. Dispones de un enlace directo para que tus clientes elijan servicio, colaborador, fecha y horario disponible según tus reglas.',
    },
    {
      question: '¿Puedo ver el sistema antes de contratar?',
      answer:
        '¡Por supuesto! En la demostración guiada te mostramos en vivo cómo funciona la agenda y aclaramos todas tus preguntas.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-14 md:py-18 bg-[#f7f9ff]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#1660ff] bg-[#edf3ff] border border-[#dee5f4] px-3.5 py-1 rounded-full">
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight">
            Resolvemos tus dudas
          </h2>
          <p className="text-sm font-medium text-[#344054]">
            Respuestas claras a las preguntas más comunes sobre la plataforma.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const contentId = `faq-content-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#dee5f4] overflow-hidden transition-all shadow-2xs"
              >
                <button
                  id={buttonId}
                  onClick={() => toggleFAQ(idx)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-[#f7f9ff] transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] cursor-pointer"
                >
                  <span className="text-base font-extrabold text-[#061250] flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#1660ff] shrink-0" />
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-[#edf3ff] text-[#1660ff] flex items-center justify-center shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-[#1660ff] text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-6 pt-2 text-sm text-[#344054] font-medium leading-relaxed border-t border-[#dee5f4]/60 animate-in fade-in duration-200"
                  >
                    <p className="line-clamp-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
