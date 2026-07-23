import React from 'react';
import { ArrowRight, Play, ShieldCheck } from 'lucide-react';
import { CompactHeroAgenda } from './CompactHeroAgenda';

interface HeroSectionProps {
  onOpenDemoModal: () => void;
  onNavigateToHowItWorks: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenDemoModal,
  onNavigateToHowItWorks,
}) => {
  return (
    <section
      className="relative pt-36 pb-28 md:pt-44 md:pb-32 overflow-hidden text-white"
      style={{
        background: 'radial-gradient(circle at 50% 100%, #ffffff 0%, #d8e5ff 20%, #6fa3ff 45%, #1b53e4 70%, #03081e 100%)',
      }}
    >
      {/* Subtle background glow accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1660ff]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#1660ff]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-7 md:space-y-8 text-left">
            
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 bg-white text-[#1660ff] font-mono text-[0.7rem] uppercase tracking-[0.15em] px-3 py-1 rounded-full font-bold shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#1660ff]" />
              <span>GESTIÓN PARA NEGOCIOS POR CITAS</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              Tus citas, clientes y <span className="text-white">personal bajo control</span>
            </h1>

            {/* Body Copy */}
            <p className="text-lg sm:text-xl text-white leading-relaxed max-w-2xl font-normal">
              Menos desorden. Más claridad. Una sola plataforma para organizar tu operación diaria.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenDemoModal}
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-[#005696] border-0 text-base font-bold px-8 py-4 rounded-xl transition-all shadow-xl focus:outline-hidden focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#061250] cursor-pointer"
              >
                <span>Solicitar demostración</span>
                <ArrowRight className="w-5 h-5 text-[#005696]" />
              </button>

              <button
                onClick={onNavigateToHowItWorks}
                className="inline-flex items-center justify-center gap-2 bg-[#004be4] hover:bg-[#003cb8] text-white border border-white/20 text-base font-bold px-6 py-4 rounded-xl transition-all backdrop-blur-xs focus:outline-hidden focus:ring-2 focus:ring-white cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-white" />
                <span className="text-white">Ver cómo funciona</span>
              </button>
            </div>

            {/* Support Text */}
            <div className="pt-2 flex items-center gap-2 text-sm font-extrabold text-[#222222]">
              <ShieldCheck className="w-4 h-4 text-[#f8f8f8] shrink-0" />
              <span className="text-[#222222]">Ideal para barberías, salones y negocios de servicios.</span>
            </div>

          </div>

          {/* Right Compact Agenda View Column */}
          <div className="lg:col-span-5 relative lg:scale-[1.05] lg:origin-center">
            <CompactHeroAgenda />
          </div>

        </div>
      </div>
    </section>
  );
};


