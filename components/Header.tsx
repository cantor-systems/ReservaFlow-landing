"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useDemoModal } from './DemoModalContext';

const NAV_LINKS = [
  { href: '/#beneficios', label: 'Beneficios' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/#faq', label: 'Preguntas frecuentes' },
] as const;

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { openDemoModal } = useDemoModal();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    desktopQuery.addEventListener('change', handleViewportChange);
    return () => desktopQuery.removeEventListener('change', handleViewportChange);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileCtaClick = () => {
    setMobileMenuOpen(false);
    openDemoModal('header_mobile');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-rf-surface border-b border-rf-border font-rf-sans transition-shadow duration-200 ${
        isScrolled ? 'shadow-xs' : 'shadow-none'
      }`}
    >
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
          {/* Official Corporate Logo */}
          <Link
            href="/"
            onClick={handleNavClick}
            className="inline-flex shrink-0 items-center rounded-rf-control py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
            aria-label="ReservaFlow — Ir al inicio"
          >
            <img
              src="/images/brand/reservaflow-logo-horizontal.svg"
              alt="ReservaFlow"
              width={176}
              height={40}
              decoding="async"
              className="block h-auto w-[160px] sm:w-[172px] select-none"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-8"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center px-1 py-2 text-[15px] font-medium text-rf-foreground hover:text-rf-primary hover:underline underline-offset-4 decoration-2 rounded-rf-control transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openDemoModal('header_desktop')}
              className="group inline-flex items-center justify-center gap-2 min-h-rf-touch px-5 py-2.5 bg-rf-primary text-rf-primary-foreground text-sm font-semibold rounded-rf-control hover:opacity-90 active:opacity-95 transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
            >
              <span>Solicitar demostración</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center min-h-rf-touch min-w-rf-touch rounded-rf-control text-rf-foreground hover:bg-rf-surface-subtle transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="lg:hidden bg-rf-surface border-t border-rf-border"
        >
          <nav
            aria-label="Navegación móvil"
            className="max-w-rf mx-auto px-4 sm:px-6 pt-2 pb-5"
          >
            <ul className="divide-y divide-rf-border">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex items-center min-h-rf-touch w-full py-3 px-2 text-[15px] font-medium text-rf-foreground hover:text-rf-primary hover:bg-rf-surface-subtle hover:underline underline-offset-4 rounded-rf-control transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-4 mt-2 border-t border-rf-border">
              <button
                type="button"
                onClick={handleMobileCtaClick}
                className="group w-full inline-flex items-center justify-center gap-2 min-h-rf-touch px-5 py-3 bg-rf-primary text-rf-primary-foreground text-[15px] font-semibold rounded-rf-control hover:opacity-90 active:opacity-95 transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
              >
                <span>Solicitar demostración</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
