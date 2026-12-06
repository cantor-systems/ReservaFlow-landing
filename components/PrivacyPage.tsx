import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export const PrivacyPage: React.FC = () => {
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
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>DOCUMENTACIÓN LEGAL</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-rf-foreground tracking-[-0.02em] leading-tight">
            Política de Privacidad
          </h1>

          <p className="text-xs sm:text-sm text-rf-muted-foreground">
            Última actualización: Julio de 2026
          </p>

          <div className="text-sm sm:text-[15px] text-rf-foreground space-y-6 leading-relaxed border-t border-rf-border pt-6">
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">1. Compromiso de Privacidad</h2>
              <p className="text-rf-muted-foreground">
                En ReservaFlow respetamos y protegemos la información de los usuarios y de sus negocios. Esta política describe cómo recopilamos, utilizamos y resguardamos la información proporcionada a través de nuestra plataforma y sitios web oficiales.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">2. Información que Recopilamos</h2>
              <p className="text-rf-muted-foreground">
                Para coordinar demostraciones comerciales y brindar el servicio de gestión, solicitamos información básica como:
              </p>
              <ul className="list-disc pl-5 text-rf-muted-foreground space-y-1.5">
                <li>Nombre completo del responsable del negocio.</li>
                <li>Nombre y tipo de establecimiento (barbería, salón de belleza, estética, etc.).</li>
                <li>Número de teléfono o WhatsApp de contacto comercial.</li>
                <li>Correo electrónico.</li>
                <li>Información sobre el número aproximado de colaboradores.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">3. Uso de la Información</h2>
              <p className="text-rf-muted-foreground">
                La información recopilada se utiliza exclusivamente para:
              </p>
              <ul className="list-disc pl-5 text-rf-muted-foreground space-y-1.5">
                <li>Coordinar y personalizar las demostraciones del software ReservaFlow.</li>
                <li>Responder consultas o brindar soporte sobre las funciones de la plataforma.</li>
                <li>Mejorar la experiencia de usuario y la calidad de nuestro servicio.</li>
              </ul>
              <p className="text-rf-foreground pt-1 font-semibold">
                Nunca vendemos, alquilamos ni comercializamos datos personales con terceros con fines publicitarios.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">4. Seguridad de los Datos</h2>
              <p className="text-rf-muted-foreground">
                Implementamos medidas de seguridad técnicas y organizativas para proteger la información contra accesos no autorizados, alteraciones o divulgación.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-rf-foreground">5. Contacto</h2>
              <p className="text-rf-muted-foreground">
                Si tienes preguntas relativas al tratamiento de tus datos o deseas solicitar la actualización o eliminación de tus registros de contacto, escríbenos a <strong className="text-rf-foreground">contacto@reservaflow.app</strong>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
