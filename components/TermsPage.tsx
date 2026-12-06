import React from 'react';
import { ArrowLeft, FileCheck } from 'lucide-react';
import Link from 'next/link';

export const TermsPage: React.FC = () => {
  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-20 bg-rf-surface min-h-screen font-rf-sans text-rf-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-rf-surface-subtle border border-rf-border px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
            <FileCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>CONDICIONES DEL SERVICIO</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-rf-foreground tracking-[-0.02em] leading-tight">
            Términos y Condiciones
          </h1>

          <p className="text-xs sm:text-sm text-rf-muted-foreground">
            Última actualización: Julio de 2026
          </p>

          <div className="text-sm sm:text-[15px] text-rf-foreground space-y-6 leading-relaxed border-t border-rf-border pt-6">
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">1. Aceptación de los Términos</h2>
              <p className="text-rf-muted-foreground">
                Al solicitar una demostración o contratar los servicios de ReservaFlow, aceptas regirte por las presentes condiciones de uso.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">2. Naturaleza del Software</h2>
              <p className="text-rf-muted-foreground">
                ReservaFlow es una plataforma SaaS (Software como Servicio) diseñada para facilitar el control operativo, la organización de citas, la administración de clientes y la gestión de colaboradores en salones de belleza, barberías y negocios similares.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">3. Demostraciones Comerciales</h2>
              <p className="text-rf-muted-foreground">
                Las demostraciones solicitadas mediante nuestros formularios son sesiones informativas sin compromiso de compra. No requieren la introducción de datos de pago.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">4. Responsabilidad del Usuario</h2>
              <p className="text-rf-muted-foreground">
                El propietario o administrador del negocio es responsable de mantener la veracidad de la información ingresada en el sistema y de garantizar que los colaboradores respeten la privacidad de la información de los clientes atendidos.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">5. Modificaciones a los Términos</h2>
              <p className="text-rf-muted-foreground">
                ReservaFlow se reserva el derecho de actualizar o modificar estos términos para adaptarse a mejoras funcionales o cambios normativos.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
