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

            <section className="space-y-4 border-t border-rf-border pt-6">
              <h2 className="text-lg font-semibold text-rf-foreground">
                Cookies y tecnologías de análisis
              </h2>
              <p className="text-rf-muted-foreground">
                En el sitio web de ReservaFlow utilizamos cookies y tecnologías similares para facilitar su funcionamiento, conocer la interacción de los visitantes y mejorar la experiencia de navegación.
              </p>

              <div className="space-y-2 pt-1">
                <h3 className="text-base font-semibold text-rf-foreground">
                  Tecnologías necesarias
                </h3>
                <p className="text-rf-muted-foreground">
                  Utilizamos mecanismos de almacenamiento local necesarios para conservar determinadas preferencias del usuario y facilitar el funcionamiento del sitio web.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <h3 className="text-base font-semibold text-rf-foreground">
                  Tecnologías de análisis opcionales
                </h3>
                <p className="text-rf-muted-foreground">
                  Con tu autorización, utilizamos las siguientes herramientas:
                </p>
                <ul className="list-disc pl-5 text-rf-muted-foreground space-y-1.5">
                  <li>
                    <strong className="text-rf-foreground">Google Analytics 4:</strong> permite analizar las visitas, la navegación, las interacciones con el sitio y el rendimiento de nuestros canales de comunicación comercial.
                  </li>
                  <li>
                    <strong className="text-rf-foreground">Microsoft Clarity:</strong> permite analizar patrones de navegación, interacciones, mapas de calor y grabaciones de sesiones con el propósito de identificar oportunidades de mejora en la experiencia de usuario.
                  </li>
                </ul>
                <p className="text-rf-muted-foreground">
                  Estas herramientas pueden procesar información técnica relacionada con el dispositivo, navegador, páginas visitadas, identificadores de sesión e interacciones con el sitio.
                </p>
                <p className="text-rf-muted-foreground">
                  Implementamos medidas destinadas a evitar que los datos personales introducidos en nuestros formularios sean transmitidos a las herramientas de análisis, incluyendo mecanismos de enmascaramiento de información.
                </p>
                <p className="text-rf-muted-foreground">
                  Las tecnologías analíticas opcionales se activan únicamente cuando otorgas tu consentimiento. Actualmente, no las utilizamos con fines de publicidad personalizada.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <h3 className="text-base font-semibold text-rf-foreground">
                  Gestión de preferencias
                </h3>
                <p className="text-rf-muted-foreground">
                  Puedes aceptar o rechazar las tecnologías analíticas opcionales y modificar o revocar tu consentimiento en cualquier momento mediante la opción «Preferencias de cookies», ubicada en el pie de página del sitio web.
                </p>
                <p className="text-rf-muted-foreground">
                  El rechazo de estas tecnologías no impide navegar por el sitio ni solicitar una demostración de ReservaFlow.
                </p>
                <p className="text-rf-muted-foreground">
                  Para conocer más sobre el tratamiento de información por parte de estos proveedores, puedes consultar sus respectivas políticas de privacidad:
                </p>
                <ul className="list-disc pl-5 text-rf-muted-foreground space-y-1.5">
                  <li>
                    Google:{' '}
                    <a
                      href="https://policies.google.com/privacy?hl=es"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Política de privacidad de Google (se abre en una nueva pestaña)"
                      className="text-rf-primary font-medium underline underline-offset-4 hover:opacity-85 rounded-rf-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2 break-words"
                    >
                      https://policies.google.com/privacy?hl=es
                    </a>
                  </li>
                  <li>
                    Microsoft:{' '}
                    <a
                      href="https://privacy.microsoft.com/es-mx/privacystatement"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Declaración de privacidad de Microsoft (se abre en una nueva pestaña)"
                      className="text-rf-primary font-medium underline underline-offset-4 hover:opacity-85 rounded-rf-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2 break-words"
                    >
                      https://privacy.microsoft.com/es-mx/privacystatement
                    </a>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
