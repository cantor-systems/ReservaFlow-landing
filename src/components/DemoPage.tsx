import React from 'react';
import { DemoForm } from './DemoForm';
import { Calendar, CheckCircle, ShieldCheck, ArrowLeft, Clock, Users, Sparkles } from 'lucide-react';
import { ActivePage } from '../types';

interface DemoPageProps {
  onNavigate: (page: ActivePage) => void;
}

export const DemoPage: React.FC<DemoPageProps> = ({ onNavigate }) => {
  return (
    <div className="pt-28 pb-20 bg-[#f7f9ff] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-[#edf3ff] border border-[#dee5f4] px-3.5 py-1.5 rounded-full text-xs font-bold text-[#1660ff]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DEMOSTRACIÓN PERSONALIZADA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight leading-tight">
              Mira cómo ReservaFlow transformará la operación de tu negocio
            </h1>

            <p className="text-base text-[#657291] leading-relaxed">
              En menos de 15 minutos te mostraremos cómo organizar la agenda, los colaboradores y los clientes de tu salón o barbería en una sola pantalla.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#dee5f4]">
              
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#edf3ff] text-[#1660ff] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#061250]">Demostración 1 a 1 en vivo</h3>
                  <p className="text-xs text-[#657291]">Atención personalizada guiada por un especialista en procesos para negocios por citas.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#edf3ff] text-[#1660ff] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#061250]">Cero compromiso</h3>
                  <p className="text-xs text-[#657291]">Conoce la herramienta sin ningún tipo de presión ni costo inicial.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#edf3ff] text-[#1660ff] flex items-center justify-center shrink-0 mt-0.5">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#061250]">Adaptado a tu equipo</h3>
                  <p className="text-xs text-[#657291]">Calculamos el impacto exacto en tiempo de gestión para el número de colaboradores de tu local.</p>
                </div>
              </div>

            </div>

            <div className="p-4 bg-white rounded-2xl border border-[#dee5f4] flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-[#1660ff] shrink-0" />
              <p className="text-xs text-[#172452] font-medium">
                ReservaFlow garantiza confidencialidad y resguardo de datos en todas las demostraciones.
              </p>
            </div>

          </div>

          {/* Right Column: Form Container */}
          <div className="lg:col-span-7">
            <div className="mb-4">
              <h2 className="text-xl font-extrabold text-[#061250]">Solicita tu sesión de demostración</h2>
              <p className="text-xs text-[#657291]">Llena los datos a continuación y nos pondremos en contacto contigo rápidamente.</p>
            </div>

            <DemoForm />
          </div>

        </div>

      </div>
    </div>
  );
};
