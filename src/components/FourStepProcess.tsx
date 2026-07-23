import React from 'react';
import { Settings, Inbox, UserCheck, Eye } from 'lucide-react';

export const FourStepProcess: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: Settings,
      title: 'Configura',
      line: 'Servicios y equipo.',
    },
    {
      number: '02',
      icon: Inbox,
      title: 'Recibe',
      line: 'La cita entra.',
    },
    {
      number: '03',
      icon: UserCheck,
      title: 'Organiza',
      line: 'Se asigna.',
    },
    {
      number: '04',
      icon: Eye,
      title: 'Controla',
      line: 'Todo visible.',
    },
  ];

  return (
    <section className="py-18 md:py-22 bg-[#f7f9ff] border-b border-[#dee5f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest uppercase text-[#1660ff] bg-[#edf3ff] border border-[#dee5f4] px-3.5 py-1 rounded-full">
            PROCESO SIMPLE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight mt-3">
            Operar con ReservaFlow en 4 pasos
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#dee5f4] relative shadow-2xs hover:border-[#1660ff]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#edf3ff] text-[#1660ff] border border-[#dee5f4] flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-[#dee5f4]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-[#061250] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#344054]">
                    {step.line}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

