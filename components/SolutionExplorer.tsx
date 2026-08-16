"use client";

import React from 'react';
import Link from 'next/link';
import { Scissors, CalendarDays, Sparkles, UsersRound, ArrowUpRight } from 'lucide-react';
import { solutionLinks } from '@/lib/solution-links';
import { SolutionType, trackSolutionExploreClick } from '@/lib/analytics';

interface SolutionCardProps {
  title: string;
  description: string;
  badge: string;
  badgeColor: 'blue' | 'purple';
  icons: React.ReactNode;
  url: string;
  ariaLabel: string;
  solutionType: SolutionType;
}

const SolutionCard: React.FC<SolutionCardProps> = ({ title, description, badge, badgeColor, icons, url, ariaLabel, solutionType }) => {
  const isExternal = url.startsWith('http');
  const isDisabled = !url;

  const badgeStyles = badgeColor === 'blue' 
    ? 'text-[#1660ff] bg-blue-50/70 border-blue-100/80'
    : 'text-purple-600 bg-purple-50/70 border-purple-100/80';

  const cardBorderStyles = badgeColor === 'blue'
    ? 'hover:border-blue-200/80'
    : 'hover:border-purple-200/80';

  /** Pathname-only destination — strips origin, query string, and hash for both absolute and relative URLs. */
  const getDestination = (rawUrl: string): string => {
    try {
      return new URL(rawUrl, 'https://www.reservaflow.app').pathname;
    } catch {
      return rawUrl.split('?')[0].split('#')[0];
    }
  };

  const handleExploreClick = () => {
    // Only fires for active (non-disabled) links.
    trackSolutionExploreClick(solutionType, getDestination(url));
  };

  return (
    <div className={`bg-gradient-to-b from-white to-[#fcfdff] rounded-2xl border border-[#dee5f4] ${cardBorderStyles} p-6 sm:p-8 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full`}>
      {/* Icon and Badge Container */}
      <div className="flex items-center justify-between mb-5 sm:mb-6">
        <div className="flex items-center gap-2">
          {icons}
        </div>
        <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1.2 rounded-full border ${badgeStyles}`}>
          {badge}
        </span>
      </div>
      
      {/* Text Info */}
      <div className="flex-grow flex flex-col justify-start">
        <h3 className="text-xl sm:text-2xl font-bold text-[#061250] mb-2 leading-tight">{title}</h3>
        <p className="text-sm sm:text-base text-[#657291] mb-6 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Button Container */}
      <div className="mt-auto pt-1">
        {isDisabled ? (
          <span
            aria-disabled="true"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-5 sm:py-2.5 rounded-xl text-sm font-semibold bg-gray-100 text-gray-400 cursor-not-allowed select-none"
          >
            Explorar solución
            <ArrowUpRight className="w-4 h-4" />
          </span>
        ) : isExternal ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            onClick={handleExploreClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-5 sm:py-2.5 rounded-xl text-sm font-bold text-white bg-[#1660ff] hover:bg-[#0c4edf] transition-colors shadow-xs hover:shadow-md focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] focus:ring-offset-2 cursor-pointer"
          >
            Explorar solución
            <ArrowUpRight className="w-4 h-4" />
          </a>
        ) : (
          <Link
            href={url}
            aria-label={ariaLabel}
            onClick={handleExploreClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:px-5 sm:py-2.5 rounded-xl text-sm font-bold text-white bg-[#1660ff] hover:bg-[#0c4edf] transition-colors shadow-xs hover:shadow-md focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] focus:ring-offset-2 cursor-pointer"
          >
            Explorar solución
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
};

export const SolutionExplorer: React.FC = () => {
  return (
    <section id="soluciones" className="py-16 md:py-24 bg-[#f7f9ff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#edf3ff] text-[#1660ff] px-3.5 py-1.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase">
            Soluciones por tipo de negocio
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#061250] tracking-tight">
            Explora ReservaFlow aplicado a tu negocio
          </h2>
          <p className="text-base sm:text-lg text-[#657291] font-medium">
            Conoce cómo se organiza la operación según el tipo de servicio.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          <SolutionCard
            title="Barberías / Peluquerías"
            description="Controla citas, disponibilidad, clientes, servicios y equipo desde una sola plataforma."
            badge="Agenda y operación diaria"
            badgeColor="blue"
            icons={
              <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-100 p-2.5 rounded-xl text-[#1660ff]">
                <Scissors className="w-5 h-5" />
                <CalendarDays className="w-5 h-5" />
              </div>
            }
            url={solutionLinks.barbershop}
            ariaLabel="Explorar solución para Barberías y Peluquerías"
            solutionType="barbershop"
          />
          <SolutionCard
            title="Salones de belleza / Estéticas"
            description="Organiza citas, especialistas, servicios y la operación diaria de tu salón o estética."
            badge="Especialistas y servicios"
            badgeColor="purple"
            icons={
              <div className="flex items-center gap-1.5 bg-purple-50 border border-purple-100 p-2.5 rounded-xl text-purple-600">
                <Sparkles className="w-5 h-5" />
                <UsersRound className="w-5 h-5" />
              </div>
            }
            url={solutionLinks.beauty}
            ariaLabel="Explorar solución para Salones de Belleza y Estéticas"
            solutionType="beauty"
          />
        </div>

      </div>
    </section>
  );
};
