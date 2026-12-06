"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useDemoModal } from './DemoModalContext';
import { OPEN_COOKIE_PREFERENCES_EVENT } from '@/lib/analytics';

const HAS_ANALYTICS_CONFIGURED = Boolean(
  process.env.NEXT_PUBLIC_GA_ID?.trim() ||
    process.env.NEXT_PUBLIC_CLARITY_ID?.trim()
);

const PRODUCT_LINKS = [
  { href: '/#beneficios', label: 'Beneficios' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/#faq', label: 'Preguntas frecuentes' },
] as const;

const LEGAL_LINKS = [
  { href: '/privacidad', label: 'Aviso de privacidad' },
  { href: '/terminos', label: 'Términos y condiciones' },
] as const;

export const Footer: React.FC = () => {
  const { openDemoModal } = useDemoModal();

  return (
    <footer className="bg-rf-surface-dark text-rf-primary-foreground font-rf-sans border-t border-white/10">
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="ReservaFlow — Ir al inicio"
              className="inline-flex items-center rounded-rf-control py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
            >
              <img
                src="/images/brand/reservaflow-logo-inverted.svg"
                alt="ReservaFlow"
                width={176}
                height={40}
                decoding="async"
                className="block h-auto w-[164px] sm:w-[176px] select-none"
              />
            </Link>

            <p className="mt-3 text-sm sm:text-[15px] font-medium text-rf-primary-foreground leading-snug max-w-sm">
              Tus citas, clientes y personal bajo control.
            </p>
            <p className="mt-1 text-sm text-rf-surface-subtle/80 leading-snug max-w-sm">
              Software de gestión para negocios por citas.
            </p>
          </div>

          {/* Columns 2 & 3 — Product + Legal & CTA (2 cols from 320px; CTA full-width below on mobile, col 3 on desktop) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-4 lg:gap-y-3 items-start">
            {/* Column 2 — Product Navigation */}
            <nav aria-label="Navegación de producto" className="min-w-0 lg:row-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-rf-surface-subtle/75 mb-2">
                Producto
              </h2>
              <ul className="space-y-0">
                {PRODUCT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center min-h-rf-touch py-1.5 text-sm font-medium leading-snug text-rf-surface-subtle hover:text-rf-primary-foreground hover:underline underline-offset-4 decoration-rf-accent rounded-rf-control transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Column 3 — Legal Navigation */}
            <nav aria-label="Información legal" className="min-w-0">
              <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-rf-surface-subtle/75 mb-2">
                Información legal
              </h2>
              <ul className="space-y-0">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center min-h-rf-touch py-1.5 text-sm font-medium leading-snug text-rf-surface-subtle hover:text-rf-primary-foreground hover:underline underline-offset-4 decoration-rf-accent rounded-rf-control transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Conversion CTA */}
            <div className="col-span-2 lg:col-span-1 lg:col-start-2 pt-0.5 lg:pt-0">
              <button
                type="button"
                onClick={() => openDemoModal('footer')}
                className="group inline-flex w-full lg:w-auto items-center justify-center gap-2 min-h-rf-touch px-5 py-2.5 bg-rf-primary text-rf-primary-foreground text-sm font-semibold rounded-rf-control hover:opacity-90 active:opacity-95 transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
              >
                <span>Solicitar demostración</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs sm:text-sm text-rf-surface-subtle/75">
            © {new Date().getFullYear()} ReservaFlow. Todos los derechos reservados.
          </p>
          {HAS_ANALYTICS_CONFIGURED && (
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent(OPEN_COOKIE_PREFERENCES_EVENT)
                )
              }
              className="inline-flex items-center min-h-rf-touch text-xs sm:text-sm font-medium text-rf-surface-subtle/80 hover:text-rf-primary-foreground hover:underline underline-offset-4 decoration-rf-accent rounded-rf-control transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
            >
              Preferencias de cookies
            </button>
          )}
        </div>
      </div>
    </footer>
  );
};

