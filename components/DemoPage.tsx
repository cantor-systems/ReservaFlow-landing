import React from 'react';
import { DemoForm } from './DemoForm';
import { CheckCircle2, ShieldCheck, ArrowLeft, Clock, Users } from 'lucide-react';
import Link from 'next/link';

export const DemoPage: React.FC = () => {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-rf-surface-subtle min-h-screen font-rf-sans text-rf-foreground">
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-rf-touch text-sm font-semibold text-rf-primary hover:underline underline-offset-4 rounded-rf-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver al inicio</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 bg-rf-surface border border-rf-border px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-rf-accent shrink-0" aria-hidden="true" />
              <span>DEMOSTRACIÓN PERSONALIZADA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-rf-foreground tracking-[-0.02em] leading-tight text-balance">
              Conoce cómo ReservaFlow organiza la operación de tu negocio
            </h1>

            <p className="text-base text-rf-foreground/80 leading-relaxed">
              Te mostraremos cómo centralizar la agenda, los clientes, los servicios y los colaboradores de tu negocio por citas en una sola plataforma.
            </p>

            <div className="space-y-4 pt-4 border-t border-rf-border">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-rf-control bg-rf-surface border border-rf-border text-rf-primary flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-rf-foreground">
                    Demostración personalizada
                  </h2>
                  <p className="text-xs sm:text-sm text-rf-foreground/75 mt-0.5 leading-relaxed">
                    Recorrido guiado enfocado en la operación diaria de negocios que trabajan por citas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-rf-control bg-rf-surface border border-rf-border text-rf-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-rf-foreground">
                    Sin compromiso
                  </h2>
                  <p className="text-xs sm:text-sm text-rf-foreground/75 mt-0.5 leading-relaxed">
                    Evalúa si la plataforma se adapta a tu forma de trabajar antes de tomar una decisión.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-rf-control bg-rf-surface border border-rf-border text-rf-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-rf-foreground">
                    Adaptado a tu equipo
                  </h2>
                  <p className="text-xs sm:text-sm text-rf-foreground/75 mt-0.5 leading-relaxed">
                    Revisamos cómo organizar horarios y citas de acuerdo con el tamaño de tu equipo.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-rf-surface rounded-rf-card border border-rf-border flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-rf-primary shrink-0" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-rf-foreground font-medium leading-snug">
                Tus datos de contacto se utilizan exclusivamente para coordinar tu demostración.
              </p>
            </div>
          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-rf-foreground">
                Solicita tu sesión de demostración
              </h2>
              <p className="text-sm text-rf-foreground/75 mt-1">
                Completa los datos a continuación y nos pondremos en contacto contigo.
              </p>
            </div>

            <DemoForm source="demo_page" />
          </div>
        </div>
      </div>
    </div>
  );
};
