"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { GoogleAnalytics } from '@next/third-parties/google';
import {
  OPEN_COOKIE_PREFERENCES_EVENT,
  AnalyticsConsentStatus,
  getStoredAnalyticsConsent,
  setAnalyticsConsentState,
} from '@/lib/analytics';

interface AnalyticsConsentProps {
  gaId?: string;
  clarityId?: string;
}

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

const ANALYTICS_COOKIE_EXACT = new Set(['_ga', '_gid', '_clck', '_clsk']);

function isAnalyticsCookieName(name: string): boolean {
  return (
    ANALYTICS_COOKIE_EXACT.has(name) ||
    name.startsWith('_ga_') ||
    name.startsWith('_gat')
  );
}

function clearOwnAnalyticsCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const hostname = window.location.hostname;
  const domainParts = hostname.split('.');
  const candidateDomains = new Set<string>([hostname]);
  for (let i = 0; i < domainParts.length - 1; i++) {
    candidateDomains.add(`.${domainParts.slice(i).join('.')}`);
  }

  const cookieEntries = document.cookie ? document.cookie.split(';') : [];
  for (const entry of cookieEntries) {
    const eqIndex = entry.indexOf('=');
    const rawName = (eqIndex === -1 ? entry : entry.slice(0, eqIndex)).trim();
    if (!rawName || !isAnalyticsCookieName(rawName)) continue;

    document.cookie = `${rawName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
    for (const domain of candidateDomains) {
      document.cookie = `${rawName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}; SameSite=Lax`;
    }
  }
}

function gtagConsentCommand(
  _command: 'consent',
  _action: 'default' | 'update',
  _params: {
    ad_storage: 'denied';
    ad_user_data: 'denied';
    ad_personalization: 'denied';
    analytics_storage: 'granted' | 'denied';
  }
): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // gtag.js requires an Arguments object in dataLayer rather than a plain Array
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function pushGoogleConsentCommand(
  command: 'default' | 'update',
  analyticsStorage: 'granted' | 'denied'
): void {
  gtagConsentCommand('consent', command, {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: analyticsStorage,
  });
}

function updateClarityConsent(analyticsStorage: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  if (typeof window.clarity === 'function') {
    window.clarity('consentv2', {
      ad_Storage: 'denied',
      analytics_Storage: analyticsStorage,
    });
  }
}

export const AnalyticsConsent: React.FC<AnalyticsConsentProps> = ({
  gaId,
  clarityId,
}) => {
  const hasAnalytics = Boolean(gaId || clarityId);
  const [consent, setConsent] = useState<AnalyticsConsentStatus | null>(null);
  const [isBannerOpen, setIsBannerOpen] = useState(false);
  const [isGaReady, setIsGaReady] = useState(false);

  // Hydrate persisted consent preference on client
  useEffect(() => {
    if (!hasAnalytics) return;

    const stored = getStoredAnalyticsConsent();
    if (stored === 'granted') {
      if (gaId) {
        pushGoogleConsentCommand('default', 'granted');
        setIsGaReady(true);
      }
      setConsent('granted');
      setIsBannerOpen(false);
    } else if (stored === 'denied') {
      setConsent('denied');
      setIsBannerOpen(false);
    } else {
      setConsent(null);
      setIsBannerOpen(true);
    }
  }, [hasAnalytics, gaId]);

  // Listen for "Preferencias de cookies" trigger from Footer
  useEffect(() => {
    if (!hasAnalytics) return;

    const handleOpenPreferences = () => {
      setIsBannerOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, handleOpenPreferences);
    return () =>
      window.removeEventListener(
        OPEN_COOKIE_PREFERENCES_EVENT,
        handleOpenPreferences
      );
  }, [hasAnalytics]);

  if (!hasAnalytics) {
    return null;
  }

  const handleAccept = () => {
    setAnalyticsConsentState('granted');

    if (gaId) {
      pushGoogleConsentCommand(isGaReady ? 'update' : 'default', 'granted');
      setIsGaReady(true);
    }
    updateClarityConsent('granted');
    setConsent('granted');
    setIsBannerOpen(false);
  };

  const handleReject = () => {
    const wasGranted = consent === 'granted';

    setAnalyticsConsentState('denied');
    setConsent('denied');
    setIsBannerOpen(false);

    if (wasGranted) {
      if (gaId) {
        pushGoogleConsentCommand('update', 'denied');
      }
      updateClarityConsent('denied');
      clearOwnAnalyticsCookies();
      // Reload with persisted 'denied' state so previously initialized scripts stop running
      window.location.reload();
    }
  };

  return (
    <>
      {consent === 'granted' && gaId && isGaReady && (
        <GoogleAnalytics gaId={gaId} />
      )}

      {consent === 'granted' && clarityId && (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", ${JSON.stringify(clarityId)});
            window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
          `}
        </Script>
      )}

      {isBannerOpen && (
        <aside
          aria-label="Preferencias de privacidad y cookies"
          className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-md z-40 bg-rf-surface border border-rf-border rounded-rf-module shadow-lg p-4 sm:p-5 font-rf-sans text-rf-foreground"
        >
          <div className="space-y-3">
            <div className="space-y-1.5">
              <p className="text-sm sm:text-[15px] font-semibold text-rf-foreground leading-snug">
                Tu privacidad es importante
              </p>
              <p className="text-xs sm:text-sm text-rf-muted-foreground leading-relaxed">
                Utilizamos tecnologías de análisis para conocer cómo se usa nuestro sitio y mejorar tu experiencia. Puedes aceptar o rechazar las cookies opcionales.{' '}
                <Link
                  href="/privacidad"
                  className="font-medium text-rf-primary underline underline-offset-2 hover:opacity-85 rounded-rf-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
                >
                  Aviso de privacidad
                </Link>
              </p>
            </div>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 pt-0.5">
              <button
                type="button"
                onClick={handleReject}
                className="inline-flex items-center justify-center min-h-rf-touch px-4 py-2.5 rounded-rf-control border border-rf-border bg-rf-surface text-rf-foreground text-xs sm:text-sm font-semibold hover:border-rf-primary hover:text-rf-primary hover:bg-rf-surface-subtle transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
              >
                Rechazar opcionales
              </button>

              <button
                type="button"
                onClick={handleAccept}
                className="inline-flex items-center justify-center min-h-rf-touch px-4 py-2.5 rounded-rf-control bg-rf-primary text-rf-primary-foreground text-xs sm:text-sm font-semibold hover:opacity-90 active:opacity-95 transition-opacity duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
              >
                Aceptar análisis
              </button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};
