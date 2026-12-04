"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  Play,
  Pause,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { useDemoModal } from './DemoModalContext';
import { trackHowItWorksClick } from '@/lib/analytics';

interface HeroSlide {
  readonly id: string;
  readonly sector: string;
  readonly desktopSrc: string;
  readonly mobileSrc: string;
  readonly alt: string;
  readonly objectPositionClass: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'peluquerias',
    sector: 'Peluquerías y salones',
    desktopSrc: '/images/hero/reservaflow-hero-desktop.webp',
    mobileSrc: '/images/hero/reservaflow-hero-mobile.webp',
    alt: 'Escena ilustrativa de administradora de salón revisando citas del día en una tablet',
    objectPositionClass:
      'object-[50%_44%] md:object-[70%_22%] lg:object-[74%_20%] xl:object-[66%_20%] 2xl:object-[58%_20%]',
  },
  {
    id: 'barberias',
    sector: 'Barberías',
    desktopSrc: '/images/hero/reservaflow-hero-barberia-desktop.webp',
    mobileSrc: '/images/hero/reservaflow-hero-barberia-mobile.webp',
    alt: 'Escena ilustrativa de barberos coordinando turnos y citas desde un teléfono',
    objectPositionClass:
      'object-[50%_34%] md:object-[74%_22%] lg:object-[78%_20%] xl:object-[70%_20%] 2xl:object-[62%_20%]',
  },
  {
    id: 'dental',
    sector: 'Consultorios dentales',
    desktopSrc: '/images/hero/reservaflow-hero-dental-desktop.webp',
    mobileSrc: '/images/hero/reservaflow-hero-dental-mobile.webp',
    alt: 'Escena ilustrativa de recepción en consultorio dental organizando citas en computadora',
    objectPositionClass:
      'object-[50%_32%] md:object-[72%_20%] lg:object-[76%_18%] xl:object-[68%_18%] 2xl:object-[60%_18%]',
  },
  {
    id: 'fisioterapia',
    sector: 'Fisioterapia y rehabilitación',
    desktopSrc: '/images/hero/reservaflow-hero-fisioterapia-desktop.webp',
    mobileSrc: '/images/hero/reservaflow-hero-fisioterapia-mobile.webp',
    alt: 'Escena ilustrativa de fisioterapeuta revisando sesiones programadas en una tablet',
    objectPositionClass:
      'object-[50%_26%] md:object-[74%_18%] lg:object-[78%_16%] xl:object-[70%_16%] 2xl:object-[62%_16%]',
  },
];

const AUTOPLAY_INTERVAL_MS = 7000;
const CROSSFADE_DURATION_MS = 900;
const SWIPE_THRESHOLD_PX = 48;

export const HeroSection: React.FC = () => {
  const { openDemoModal } = useDemoModal();

  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const [isIncomingReady, setIsIncomingReady] = useState(false);
  const [isFirstImageLoaded, setIsFirstImageLoaded] = useState(false);

  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isPointerPaused, setIsPointerPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const baseImgRef = useRef<HTMLImageElement>(null);
  const incomingImgRef = useRef<HTMLImageElement>(null);
  const preloadedUrlsRef = useRef<Set<string>>(new Set());
  const touchStateRef = useRef<{
    startX: number;
    startY: number;
    axis: 'horizontal' | 'vertical' | null;
    ignored: boolean;
  } | null>(null);

  const activeIndex = pendingIndex ?? displayedIndex;
  const activeSlide = HERO_SLIDES[activeIndex];
  const displayedSlide = HERO_SLIDES[displayedIndex];
  const pendingSlide = pendingIndex !== null ? HERO_SLIDES[pendingIndex] : null;

  const isPlaybackPaused = isUserPaused || isFocusPaused;
  const shouldAutoAdvance =
    !isPlaybackPaused &&
    !isPointerPaused &&
    !isTabHidden &&
    pendingIndex === null;

  const requestSlide = useCallback(
    (nextIndex: number) => {
      const normalized =
        ((nextIndex % HERO_SLIDES.length) + HERO_SLIDES.length) %
        HERO_SLIDES.length;

      if (normalized === displayedIndex) {
        setPendingIndex(null);
        setIsIncomingReady(false);
        return;
      }

      setPendingIndex(normalized);
      setIsIncomingReady(false);
    },
    [displayedIndex]
  );

  const handleNext = useCallback(() => {
    requestSlide(activeIndex + 1);
  }, [activeIndex, requestSlide]);

  const handlePrev = useCallback(() => {
    requestSlide(activeIndex - 1);
  }, [activeIndex, requestSlide]);

  // Detect prefers-reduced-motion after hydration (prevents hydration mismatch)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyPreference = (matches: boolean) => {
      setPrefersReducedMotion(matches);
      if (matches) {
        setIsUserPaused(true);
      }
    };

    applyPreference(mediaQuery.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      applyPreference(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Track tab visibility to pause/resume cleanly
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };

    handleVisibilityChange();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  // Mark initial image loaded if already cached before React hydration
  useEffect(() => {
    const img = baseImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setIsFirstImageLoaded(true);
    }
  }, []);

  // Progressively preload ONLY the next slide for the active viewport after slide 1 is ready
  useEffect(() => {
    if (!isFirstImageLoaded) return;

    const nextSlide = HERO_SLIDES[(displayedIndex + 1) % HERO_SLIDES.length];
    const isDesktopViewport = window.matchMedia('(min-width: 768px)').matches;
    const nextUrl = isDesktopViewport
      ? nextSlide.desktopSrc
      : nextSlide.mobileSrc;

    if (preloadedUrlsRef.current.has(nextUrl)) return;
    preloadedUrlsRef.current.add(nextUrl);

    const preloadImg = new window.Image();
    preloadImg.decoding = 'async';
    preloadImg.src = nextUrl;
  }, [displayedIndex, isFirstImageLoaded]);

  // Trigger crossfade if incoming image is already cached (double-rAF guarantees opacity-0 paints first)
  useEffect(() => {
    if (pendingIndex === null) return;
    const img = incomingImgRef.current;
    if (!img || !img.complete || img.naturalWidth === 0) return;

    if (prefersReducedMotion) {
      setIsIncomingReady(true);
      return;
    }

    let frame2 = 0;
    const frame1 = window.requestAnimationFrame(() => {
      frame2 = window.requestAnimationFrame(() => {
        setIsIncomingReady(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame1);
      if (frame2) window.cancelAnimationFrame(frame2);
    };
  }, [pendingIndex, prefersReducedMotion]);

  // Commit incoming slide after crossfade completes (or immediately under reduced motion)
  useEffect(() => {
    if (pendingIndex === null || !isIncomingReady) return;

    const duration = prefersReducedMotion ? 0 : CROSSFADE_DURATION_MS;
    const timer = window.setTimeout(() => {
      setDisplayedIndex(pendingIndex);
      setPendingIndex(null);
      setIsIncomingReady(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [pendingIndex, isIncomingReady, prefersReducedMotion]);

  // Autoplay timer (Strict Mode safe; resets automatically whenever displayedIndex changes)
  useEffect(() => {
    if (!shouldAutoAdvance) return;

    const timer = window.setTimeout(() => {
      requestSlide(displayedIndex + 1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [shouldAutoAdvance, displayedIndex, requestSlide]);

  const handleTogglePlayback = () => {
    if (isPlaybackPaused) {
      setIsUserPaused(false);
      setIsFocusPaused(false);
    } else {
      setIsUserPaused(true);
    }
  };

  const handleFocusCapture = (event: React.FocusEvent<HTMLElement>) => {
    if (
      event.target instanceof HTMLElement &&
      event.target.matches(':focus-visible')
    ) {
      setIsFocusPaused(true);
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    if (event.touches.length !== 1) return;
    const target = event.target as HTMLElement | null;
    const ignored = Boolean(
      target?.closest('button, a, input, select, textarea')
    );

    const touch = event.touches[0];
    touchStateRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      axis: null,
      ignored,
    };
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLElement>) => {
    const state = touchStateRef.current;
    if (!state || state.ignored || event.touches.length !== 1) return;

    const touch = event.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;

    if (state.axis === null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      state.axis =
        Math.abs(dx) > Math.abs(dy) * 1.2 ? 'horizontal' : 'vertical';
    }
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const state = touchStateRef.current;
    touchStateRef.current = null;

    if (
      !state ||
      state.ignored ||
      state.axis !== 'horizontal' ||
      event.changedTouches.length === 0
    ) {
      return;
    }

    const dx = event.changedTouches[0].clientX - state.startX;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;

    if (dx < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="ReservaFlow — Escenarios para negocios por citas"
      onMouseEnter={() => setIsPointerPaused(true)}
      onMouseLeave={() => setIsPointerPaused(false)}
      onFocusCapture={handleFocusCapture}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative overflow-hidden bg-rf-surface-dark font-rf-sans text-rf-primary-foreground pt-16 lg:pt-20"
    >
      <div className="relative flex flex-col lg:min-h-[640px] xl:min-h-[680px] 2xl:min-h-[720px] lg:justify-center">
        {/* Independent Responsive Photographic Stage (max 2 layers mounted: active + transitioning) */}
        <div className="relative w-full h-[300px] min-[380px]:h-[350px] sm:h-[400px] md:h-[380px] lg:absolute lg:inset-0 lg:h-full">
          {/* Base Visible Slide Layer */}
          <picture
            key={`base-${displayedSlide.id}`}
            className="block h-full w-full"
          >
            <source
              media="(min-width: 768px)"
              srcSet={displayedSlide.desktopSrc}
              type="image/webp"
              width={1983}
              height={793}
            />
            <img
              ref={baseImgRef}
              src={displayedSlide.mobileSrc}
              alt={displayedSlide.alt}
              width={948}
              height={1659}
              loading="eager"
              fetchPriority={displayedIndex === 0 ? 'high' : 'auto'}
              decoding={displayedIndex === 0 ? 'sync' : 'async'}
              onLoad={() => {
                if (!isFirstImageLoaded) {
                  setIsFirstImageLoaded(true);
                }
              }}
              className={`block h-full w-full object-cover ${displayedSlide.objectPositionClass}`}
            />
          </picture>

          {/* Incoming Crossfade Slide Layer (mounted only while loading/transitioning) */}
          {pendingSlide && (
            <picture
              key={`incoming-${pendingSlide.id}`}
              className={`pointer-events-none absolute inset-0 block h-full w-full transition-opacity ease-in-out ${
                prefersReducedMotion ? 'duration-0' : 'duration-[900ms]'
              } ${isIncomingReady ? 'opacity-100' : 'opacity-0'}`}
            >
              <source
                media="(min-width: 768px)"
                srcSet={pendingSlide.desktopSrc}
                type="image/webp"
                width={1983}
                height={793}
              />
              <img
                ref={incomingImgRef}
                src={pendingSlide.mobileSrc}
                alt={pendingSlide.alt}
                width={948}
                height={1659}
                loading="eager"
                decoding="async"
                onLoad={() => setIsIncomingReady(true)}
                onError={() => {
                  setPendingIndex(null);
                  setIsIncomingReady(false);
                }}
                className={`block h-full w-full object-cover ${pendingSlide.objectPositionClass}`}
              />
            </picture>
          )}

          {/* Mobile & Tablet Vertical Transition Overlay (photo -> graphite) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-36 lg:hidden"
            style={{
              backgroundImage:
                'linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--brand-graphite) 52%, transparent) 52%, var(--brand-graphite) 100%)',
            }}
          />

          {/* Desktop Left-to-Right Editorial Overlay (preserves protagonists & device on right) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(90deg, color-mix(in srgb, var(--brand-graphite) 92%, transparent) 0%, color-mix(in srgb, var(--brand-graphite) 86%, transparent) 30%, color-mix(in srgb, var(--brand-graphite) 58%, transparent) 46%, color-mix(in srgb, var(--brand-graphite) 18%, transparent) 60%, transparent 72%)',
            }}
          />
        </div>

        {/* Fixed Commercial Editorial Content Layer */}
        <div className="relative z-10 w-full max-w-rf mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 sm:pt-5 sm:pb-10 lg:pt-14 lg:pb-10">
          <div className="max-w-xl lg:max-w-[490px] xl:max-w-[540px] space-y-5 sm:space-y-6 text-left">
            {/* Eyebrow Identifier */}
            <div
              className="inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-rf-surface-subtle border"
              style={{
                backgroundColor:
                  'color-mix(in srgb, var(--brand-emerald) 14%, var(--brand-graphite))',
                borderColor:
                  'color-mix(in srgb, var(--brand-emerald) 35%, transparent)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full bg-rf-accent shrink-0"
                aria-hidden="true"
              />
              <span className="leading-snug">GESTIÓN PARA NEGOCIOS POR CITAS</span>
            </div>

            {/* Main Headline (single fixed H1 across all slides) */}
            <h1 className="text-[2rem] min-[380px]:text-[2.125rem] sm:text-[2.5rem] lg:text-[3.125rem] xl:text-[3.5rem] font-bold tracking-[-0.025em] leading-[1.08] text-rf-primary-foreground text-balance">
              Tus citas, clientes y personal{' '}
              <span className="text-rf-accent">bajo control</span>
            </h1>

            {/* Body Copy */}
            <p className="text-base lg:text-lg font-normal leading-relaxed text-rf-surface-subtle max-w-lg">
              Menos desorden. Más claridad. Una sola plataforma para organizar tu operación diaria.
            </p>

            {/* CTA Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => openDemoModal('hero')}
                className="group inline-flex items-center justify-center gap-2 min-h-rf-touch px-6 py-3 bg-rf-primary text-rf-primary-foreground text-[15px] font-semibold rounded-rf-control hover:opacity-90 active:opacity-95 transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
              >
                <span>Solicitar demostración</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>

              <Link
                href="/#como-funciona"
                onClick={() => trackHowItWorksClick('hero')}
                className="inline-flex items-center justify-center gap-2 min-h-rf-touch px-5 py-3 bg-white/10 hover:bg-white/15 text-rf-primary-foreground border border-white/30 hover:border-white/55 text-[15px] font-semibold rounded-rf-control transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
              >
                <Play className="w-4 h-4 text-rf-accent shrink-0" aria-hidden="true" />
                <span>Ver cómo funciona</span>
              </Link>
            </div>

            {/* Updated Support Text */}
            <div className="pt-1 flex items-center gap-2 text-sm font-medium text-rf-surface-subtle/85">
              <ShieldCheck className="w-4 h-4 text-rf-accent shrink-0" aria-hidden="true" />
              <span>
                Ideal para barberías, salones, consultorios y negocios que trabajan por citas.
              </span>
            </div>
          </div>

          {/* Discrete Multisector Slider Controls & Active Sector Indicator */}
          <div className="mt-8 lg:mt-10 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
            {/* Active Sector Identifier (fixed height, integrated with slider controls) */}
            <div
              className="inline-flex items-center gap-2 min-h-[24px] text-xs sm:text-sm font-medium text-rf-surface-subtle"
              aria-live="off"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-rf-accent shrink-0"
                aria-hidden="true"
              />
              <span className="text-rf-surface-subtle/75">Escenario:</span>
              <span className="font-semibold text-rf-primary-foreground">
                {activeSlide.sector}
              </span>
              <span className="sr-only">
                ({activeIndex + 1} de {HERO_SLIDES.length})
              </span>
            </div>

            {/* Position Indicators + Prev / Next / Pause-Play Controls */}
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label="Controles del carrusel de escenarios"
            >
              {/* Slide Position Indicators */}
              <div className="flex items-center mr-1">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => requestSlide(index)}
                      aria-label={`Ver escenario ${index + 1} de ${HERO_SLIDES.length}: ${slide.sector}`}
                      aria-current={isActive ? 'true' : undefined}
                      className="inline-flex items-center justify-center min-h-rf-touch min-w-rf-touch rounded-rf-control cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-1.5 rounded-full transition-all duration-200 motion-reduce:transition-none ${
                          isActive
                            ? 'w-7 bg-rf-accent'
                            : 'w-2.5 bg-white/40 hover:bg-white/70'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Previous Slide Button */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Escenario anterior"
                className="inline-flex items-center justify-center min-h-rf-touch min-w-rf-touch rounded-rf-control text-rf-surface-subtle hover:text-rf-primary-foreground hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>

              {/* Next Slide Button */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente escenario"
                className="inline-flex items-center justify-center min-h-rf-touch min-w-rf-touch rounded-rf-control text-rf-surface-subtle hover:text-rf-primary-foreground hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>

              {/* Pause / Play Toggle Button */}
              <button
                type="button"
                onClick={handleTogglePlayback}
                aria-pressed={isPlaybackPaused}
                aria-label={
                  isPlaybackPaused
                    ? 'Reanudar rotación automática de escenarios'
                    : 'Pausar rotación automática de escenarios'
                }
                className="inline-flex items-center justify-center min-h-rf-touch min-w-rf-touch rounded-rf-control text-rf-surface-subtle hover:text-rf-primary-foreground hover:bg-white/10 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-accent focus-visible:ring-offset-2 focus-visible:ring-offset-rf-surface-dark"
              >
                {isPlaybackPaused ? (
                  <Play className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


