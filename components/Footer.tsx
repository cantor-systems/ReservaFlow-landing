"use client";

import React from 'react';
import { Calendar } from 'lucide-react';
import Link from 'next/link';
import { useDemoModal } from './DemoModalContext';

export const Footer: React.FC = () => {
  const { openDemoModal } = useDemoModal();

  return (
    <footer className="bg-[#061250] text-white py-12 md:py-14 border-t border-[#0c1a61]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          {/* Brand Info */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-hidden"
          >
            <div className="w-9 h-9 rounded-xl bg-[#1660ff] flex items-center justify-center text-white">
              <Calendar className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-white">
              Reserva<span className="text-[#1660ff]">Flow</span>
            </span>
          </Link>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-7 sm:gap-10 text-sm text-blue-100 font-semibold">
            <Link
              href="/#como-funciona"
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cómo funciona
            </Link>
            <Link
              href="/#beneficios"
              className="hover:text-white transition-colors cursor-pointer"
            >
              Beneficios
            </Link>
            <Link
              href="/privacidad"
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacidad
            </Link>
            <Link
              href="/terminos"
              className="hover:text-white transition-colors cursor-pointer"
            >
              Términos
            </Link>
            <button
              onClick={() => openDemoModal('footer')}
              className="text-[#1660ff] font-bold hover:underline cursor-pointer"
            >
              Solicitar demostración
            </button>
          </nav>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-blue-200 font-medium gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} ReservaFlow. Todos los derechos reservados.</p>
          <p className="font-semibold text-blue-300">Software de gestión para negocios por citas.</p>
        </div>

      </div>
    </footer>
  );
};

