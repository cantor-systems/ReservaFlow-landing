import React from 'react';
import { CalendarDays, Users, UserCheck, Tag } from 'lucide-react';

export const CoreFeatures: React.FC = () => {
  const features = [
    {
      icon: CalendarDays,
      title: 'Citas',
      subtitle: 'Agenda diaria.',
    },
    {
      icon: Users,
      title: 'Clientes',
      subtitle: 'Historial y datos.',
    },
    {
      icon: UserCheck,
      title: 'Equipo',
      subtitle: 'Horarios y personal.',
    },
    {
      icon: Tag,
      title: 'Servicios',
      subtitle: 'Precios y duración.',
    },
  ];

  return (
    <section className="py-18 md:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest uppercase text-[#1660ff] bg-[#edf3ff] border border-[#dee5f4] px-3.5 py-1 rounded-full">
            FUNCIONES PRINCIPALES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight mt-3">
            Lo esencial para operar mejor
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-[#f7f9ff] rounded-2xl p-7 sm:p-8 min-h-[110px] border border-[#dee5f4] flex items-center gap-4 hover:border-[#1660ff]/40 transition-all shadow-2xs"
              >
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-[#edf3ff] text-[#1660ff] border border-[#dee5f4] flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#061250]">
                    {feat.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#1660ff]">
                    {feat.subtitle}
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

