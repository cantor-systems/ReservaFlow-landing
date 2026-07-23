import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';

export const CurrentProblem: React.FC = () => {
  const problemPoints = [
    'WhatsApp saturado y chats perdidos',
    'Horarios duplicados y encavalgados',
    'Libretas y registros desordenados',
  ];

  const solutionPoints = [
    'Agenda centralizada y en tiempo real',
    'Disponibilidad clara por especialista',
    'Clientes y equipo siempre conectados',
  ];

  return (
    <section className="py-18 md:py-22 bg-[#f7f9ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#1660ff] bg-[#edf3ff] border border-[#dee5f4] px-3.5 py-1 rounded-full">
            EL PROBLEMA ACTUAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight">
            Hoy las citas suelen vivir en muchos lugares a la vez
          </h2>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Card: Sin ReservaFlow */}
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#dee5f4] shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 pb-6 border-b border-[#dee5f4]">
                <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#061250]">Sin ReservaFlow</h3>
                  <p className="text-xs sm:text-sm text-[#475467] font-semibold">Procesos manuales</p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {problemPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-center gap-3.5 p-4 rounded-xl bg-rose-50/60 border border-rose-100">
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    <span className="text-base font-bold text-[#061250]">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card: Con ReservaFlow */}
          <div className="bg-[#061250] text-white rounded-2xl p-8 sm:p-10 border border-[#0c1a61] shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#1660ff]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3.5 pb-6 border-b border-white/10">
                <div className="w-11 h-11 rounded-xl bg-[#1660ff] text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">Con ReservaFlow</h3>
                  <p className="text-xs sm:text-sm text-blue-200 font-semibold">Operación integrada</p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                {solutionPoints.map((pt, idx) => (
                  <div key={idx} className="flex items-center gap-3.5 p-4 rounded-xl bg-white/10 border border-white/10 backdrop-blur-xs">
                    <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                    <span className="text-base font-bold text-white">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

