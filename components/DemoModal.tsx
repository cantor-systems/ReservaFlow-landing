"use client";

import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { DemoForm } from './DemoForm';
import { DemoCTASource } from '@/lib/analytics';

interface DemoModalProps {
  isOpen: boolean;
  source: DemoCTASource | null;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, source, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Save previously focused element
      previousFocusRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';

      // Move focus to modal container or close button
      const timer = setTimeout(() => {
        if (modalRef.current) {
          const focusable = modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length > 0) {
            focusable[0]?.focus();
          } else {
            modalRef.current.focus();
          }
        }
      }, 50);

      return () => {
        clearTimeout(timer);
      };
    } else {
      document.body.style.overflow = 'unset';
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Focus trap logic
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-rf-surface-dark/70 font-rf-sans"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        className="relative w-full max-w-xl bg-rf-surface rounded-rf-module border border-rf-border shadow-xl overflow-hidden my-6 max-h-[90vh] flex flex-col focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header — Corporate Graphite */}
        <div className="bg-rf-surface-dark text-rf-primary-foreground px-5 py-5 sm:px-6 sm:py-6 relative shrink-0 border-b border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 inline-flex items-center justify-center min-h-rf-touch min-w-rf-touch rounded-rf-control text-rf-surface-subtle hover:text-rf-primary-foreground hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark cursor-pointer"
            aria-label="Cerrar modal de demostración"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-rf-accent mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-rf-accent shrink-0" aria-hidden="true" />
            <span>DEMOSTRACIÓN DE RESERVAFLOW</span>
          </p>

          <h2
            id="demo-modal-title"
            className="text-xl sm:text-2xl font-bold text-rf-primary-foreground tracking-[-0.02em] pr-10 leading-snug"
          >
            Solicitar demostración personalizada
          </h2>
          <p className="text-xs sm:text-sm text-rf-surface-subtle/80 mt-1 leading-relaxed">
            Completa tus datos y coordinaremos una sesión adaptada a tu negocio.
          </p>
        </div>

        {/* Modal Body with Form */}
        <div className="p-5 sm:p-6 overflow-y-auto bg-rf-surface-subtle">
          <DemoForm key={source ?? 'modal'} isCompact source={source ?? 'hero'} />
        </div>
      </div>
    </div>
  );
};

