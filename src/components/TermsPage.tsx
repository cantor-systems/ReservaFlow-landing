import React from 'react';
import { ArrowLeft, FileCheck, Shield } from 'lucide-react';
import { ActivePage } from '../types';

interface TermsPageProps {
  onNavigate: (page: ActivePage) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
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
            <FileCheck className="w-3.5 h-3.5" />
            <span>CONDICIONES DEL SERVICIO</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight">
            Términos y Condiciones
          </h1>

          <p className="text-xs text-[#657291]">
            Última actualización: Julio de 2026
          </p>

          <div className="prose prose-slate max-w-none text-sm text-[#172452] space-y-6 leading-relaxed border-t border-[#dee5f4] pt-6">
            
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">1. Aceptación de los Términos</h2>
              <p className="text-[#657291]">
                Al solicitar una demostración o contratar los servicios de ReservaFlow, aceptas regirte por las presentes condiciones de uso.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">2. Naturaleza del Software</h2>
              <p className="text-[#657291]">
                ReservaFlow es una plataforma SaaS (Software como Servicio) diseñada para facilitar el control operativo, la organización de citas, la administración de clientes y la gestión de colaboradores en salones de belleza, barberías y negocios similares.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">3. Demostraciones Comerciales</h2>
              <p className="text-[#657291]">
                Las demostraciones solicitadas mediante nuestros formularios son sesiones informativas sin compromiso de compra. No requieren la introducción de datos de pago.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">4. Responsabilidad del Usuario</h2>
              <p className="text-[#657291]">
                El propietario o administrador del negocio es responsable de mantener la veracidad de la información ingresada en el sistema y de garantizar que los colaboradores respeten la privacidad de la información de los clientes atendidos.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#061250]">5. Modificaciones a los Términos</h2>
              <p className="text-[#657291]">
                ReservaFlow se reserva el derecho de actualizar o modificar estos términos para adaptarse a mejoras funcionales o cambios normativos.
              </p>
            </section>

          </div>

        </div>

      </div>
    </div>
  );
};
