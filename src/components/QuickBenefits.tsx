import React from 'react';
import { Layers, ShieldCheck, HeartHandshake, LayoutGrid } from 'lucide-react';

export const QuickBenefits: React.FC = () => {
  const benefits = [
    { icon: Layers, title: 'Menos desorden' },
    { icon: ShieldCheck, title: 'Más control' },
    { icon: HeartHandshake, title: 'Mejor experiencia' },
    { icon: LayoutGrid, title: 'Todo en un lugar' },
  ];

  return (
    <section id="beneficios" className="py-16 md:py-18 bg-white border-y border-[#dee5f4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title above benefits */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#061250] tracking-tight">
            Una forma más simple de administrar tu negocio.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-[#f7f9ff] rounded-2xl p-5 border border-[#dee5f4] flex items-center gap-3.5 shadow-2xs hover:border-[#1660ff]/40 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#edf3ff] text-[#1660ff] border border-[#dee5f4] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <span className="text-base font-extrabold text-[#061250]">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

