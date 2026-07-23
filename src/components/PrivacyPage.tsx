import React from 'react';
import { ArrowLeft, ShieldCheck, Lock, FileText } from 'lucide-react';
import { ActivePage } from '../types';

interface PrivacyPageProps {
  onNavigate: (page: ActivePage) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1660ff] hover:text-[#0c4edf] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al inicio</span>
          </button>
        </div>

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#edf3ff] border border-[#dee5f4] px-3.5 py-1.5 rounded-full text-xs font-bold text-[#1660ff]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DOCUMENTACIÓN LEGAL</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight">
            Política de Privacidad
          </h1>

          <p className="text-xs text-[#657291]">
            Última actualización: Julio de 2026
          </p>

          <div className="prose prose-slate max-w-none text-sm text-[#172452] space-y-6 leading-relaxed border-t border-[#dee5f4] pt-6">
            
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">1. Compromiso de Privacidad</h2>
              <p className="text-[#657291]">
                En ReservaFlow respetamos y protegemos la información de los usuarios y de sus negocios. Esta política describe cómo recopilamos, utilizamos y resguardamos la información proporcionada a través de nuestra plataforma y sitios web oficiales.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">2. Información que Recopilamos</h2>
              <p className="text-[#657291]">
                Para coordinar demostraciones comerciales y brindar el servicio de gestión, solicitamos información básica como:
              </p>
              <ul className="list-disc pl-5 text-[#657291] space-y-1">
                <li>Nombre completo del responsable del negocio.</li>
                <li>Nombre y tipo de establecimiento (barbería, salón de belleza, estética, etc.).</li>
                <li>Número de teléfono o WhatsApp de contacto comercial.</li>
                <li>Correo electrónico.</li>
                <li>Información sobre el número aproximado de colaboradores.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">3. Uso de la Información</h2>
              <p className="text-[#657291]">
                La información recopilada se utiliza exclusivamente para:
              </p>
              <ul className="list-disc pl-5 text-[#657291] space-y-1">
                <li>Coordinar y personalizar las demostraciones del software ReservaFlow.</li>
                <li>Responder consultas o brindar soporte sobre las funciones de la plataforma.</li>
                <li>Mejorar la experiencia de usuario y la calidad de nuestro servicio.</li>
              </ul>
              <p className="text-[#657291] pt-1 font-semibold">
                Nunca vendemos, alquilamos ni comercializamos datos personales con terceros con fines publicitarios.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">4. Seguridad de los Datos</h2>
              <p className="text-[#657291]">
                Implementamos medidas de seguridad técnicas y organizativas para proteger la información contra accesos no autorizados, alteraciones o divulgación.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">5. Contacto</h2>
              <p className="text-[#657291]">
                Si tienes preguntas relativas al tratamiento de tus datos o deseas solicitar la actualización o eliminación de tus registros de contacto, escríbenos a <strong className="text-[#061250]">contacto@reservaflow.app</strong>.
              </p>
            </section>

          </div>

        </div>

      </div>
    </div>
  );
};
