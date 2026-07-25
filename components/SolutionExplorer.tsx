import React from 'react';
import Link from 'next/link';
import { Scissors, Sparkles, ExternalLink, ArrowRight } from 'lucide-react';
import { solutionLinks } from '@/lib/solution-links';

interface SolutionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  url: string;
}

const SolutionCard: React.FC<SolutionCardProps> = ({ title, description, icon, url }) => {
  const isExternal = url.startsWith('http');
  const isDisabled = !url;

  return (
    <div className="bg-white rounded-2xl border border-[#dee5f4] p-8 shadow-xs hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="w-12 h-12 rounded-xl bg-[#edf3ff] text-[#1660ff] flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-[#061250] mb-3">{title}</h3>
      <p className="text-base text-[#657291] mb-8 flex-grow leading-relaxed">
        {description}
      </p>
      <div className="mt-auto">
        {isDisabled ? (
          <span
            aria-disabled="true"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-gray-100 text-gray-400 cursor-not-allowed select-none"
          >
            Explorar solución
            <ArrowRight className="w-4 h-4" />
          </span>
        ) : isExternal ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#1660ff]/10 text-[#1660ff] hover:bg-[#1660ff]/20 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] focus:ring-offset-2"
          >
            Explorar solución
            <ExternalLink className="w-4 h-4" />
          </a>
        ) : (
          <Link
            href={url}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#1660ff]/10 text-[#1660ff] hover:bg-[#1660ff]/20 transition-colors focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] focus:ring-offset-2"
          >
            Explorar solución
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
};

export const SolutionExplorer: React.FC = () => {
  return (
    <section id="soluciones" className="py-20 md:py-32 bg-[#f7f9ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#edf3ff] text-[#1660ff] px-3 py-1.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase">
            Soluciones por tipo de negocio
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight">
            Explora ReservaFlow aplicado a tu negocio
          </h2>
          <p className="text-lg text-[#657291] font-medium">
            Conoce cómo se organiza la operación según el tipo de servicio.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          <SolutionCard
            title="Barberías / Peluquerías"
            description="Controla citas, disponibilidad, clientes, servicios y equipo desde una sola plataforma."
            icon={<Scissors className="w-6 h-6" />}
            url={solutionLinks.barbershop}
          />
          <SolutionCard
            title="Salones de belleza / Estéticas"
            description="Organiza citas, especialistas, servicios y la operación diaria de tu salón o estética."
            icon={<Sparkles className="w-6 h-6" />}
            url={solutionLinks.beauty}
          />
        </div>

      </div>
    </section>
  );
};
