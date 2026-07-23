import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { ActivePage } from '../types';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
  onOpenDemoModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  onOpenDemoModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate('home', sectionId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#dee5f4] shadow-xs py-3'
          : 'bg-white/80 backdrop-blur-xs border-b border-[#dee5f4]/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left group focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] focus:ring-offset-2 rounded-lg p-1"
            aria-label="ReservaFlow - Ir al inicio"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1660ff] flex items-center justify-center text-white shadow-xs group-hover:bg-[#0c4edf] transition-colors">
              <Calendar className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[#061250]">
                Reserva<span className="text-[#1660ff]">Flow</span>
              </span>
              <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#657291] -mt-1">
                Software de Gestión
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
            <button
              onClick={() => handleNavClick('como-funciona')}
              className="text-sm font-medium text-[#657291] hover:text-[#061250] transition-colors cursor-pointer"
            >
              Cómo funciona
            </button>
            <button
              onClick={() => handleNavClick('beneficios')}
              className="text-sm font-medium text-[#657291] hover:text-[#061250] transition-colors cursor-pointer"
            >
              Beneficios
            </button>
            <button
              onClick={() => handleNavClick('faq')}
              className="text-sm font-medium text-[#657291] hover:text-[#061250] transition-colors cursor-pointer"
            >
              Preguntas frecuentes
            </button>
          </nav>

          {/* Desktop Action */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenDemoModal}
              className="inline-flex items-center justify-center gap-2 bg-[#1660ff] hover:bg-[#0c4edf] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] focus:ring-offset-2"
            >
              <span>Solicitar demostración</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#172452] hover:bg-[#edf3ff] focus:outline-hidden focus:ring-2 focus:ring-[#1660ff]"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#dee5f4] px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-150">
          <button
            onClick={() => handleNavClick('como-funciona')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-[#172452] hover:bg-[#f7f9ff]"
          >
            Cómo funciona
          </button>
          <button
            onClick={() => handleNavClick('beneficios')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-[#172452] hover:bg-[#f7f9ff]"
          >
            Beneficios
          </button>
          <button
            onClick={() => handleNavClick('faq')}
            className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-[#172452] hover:bg-[#f7f9ff]"
          >
            Preguntas frecuentes
          </button>
          <div className="pt-2 border-t border-[#dee5f4]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#1660ff] hover:bg-[#0c4edf] text-white text-base font-semibold px-4 py-3 rounded-xl shadow-xs"
            >
              <span>Solicitar demostración</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
