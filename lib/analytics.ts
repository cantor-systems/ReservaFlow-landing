/**
 * analytics.ts
 * Centralised GA4 event helpers for ReservaFlow landing.
 *
 * Rules enforced here:
 *  - Uses sendGAEvent from @next/third-parties/google exclusively.
 *  - No PII (name, email, phone, message, customer IDs) is ever sent.
 *  - All event names are snake_case.
 *  - Types are narrow literals — no `any`.
 */

import { sendGAEvent } from '@next/third-parties/google';

// ─── Source / location union types ───────────────────────────────────────────

export type DemoCTASource =
  | 'header_desktop'
  | 'header_mobile'
  | 'hero'
  | 'intermediate_cta'
  | 'footer'
  | 'solution_peluqueria'
  | 'solution_dental'
  | 'solution_fisioterapia';

export type HowItWorksLocation = 'hero';

export type SolutionType = 'barbershop' | 'beauty';

// ─── Event parameter shapes ───────────────────────────────────────────────────

interface DemoCTAClickParams {
  location: DemoCTASource;
}

interface DemoFormOpenParams {
  source: DemoCTASource;
}

interface DemoFormSubmitSuccessParams {
  /** Predefined select value — never free text entered by the user. */
  business_type: string;
  /** Predefined select value — never free text entered by the user. */
  team_size: string;
}

interface HowItWorksClickParams {
  location: HowItWorksLocation;
}

interface SolutionExploreClickParams {
  solution_type: SolutionType;
  /** URL pathname only — no origin, no query string, no PII. */
  destination: string;
}

// ─── Typed event helpers ──────────────────────────────────────────────────────

/**
 * Fired when the user clicks any "Solicitar demostración" button.
 * Centralised in DemoModalContext — do NOT call from individual CTA components.
 */
export function trackDemoCTAClick(location: DemoCTASource): void {
  const params: DemoCTAClickParams = { location };
  sendGAEvent('event', 'demo_cta_click', params);
}

/**
 * Fired immediately after the demo modal opens.
 * Centralised in DemoModalContext — do NOT call from DemoModal.tsx.
 */
export function trackDemoFormOpen(source: DemoCTASource): void {
  const params: DemoFormOpenParams = { source };
  sendGAEvent('event', 'demo_form_open', params);
}

/**
 * Fired ONLY when the API returns { success: true } after a real fetch.
 * Must NOT be called for honeypot fake-success, validation failures, or errors.
 *
 * @param businessType - The tipoNegocio select value (predefined option, not free text).
 * @param teamSize     - The numeroColaboradores select value (predefined option, not free text).
 */
export function trackDemoFormSubmitSuccess(
  businessType: string,
  teamSize: string
): void {
  const params: DemoFormSubmitSuccessParams = {
    business_type: businessType,
    team_size: teamSize,
  };
  sendGAEvent('event', 'demo_form_submit_success', params);
}

/**
 * Fired when the user clicks the "Ver cómo funciona" link in the Hero.
 */
export function trackHowItWorksClick(location: HowItWorksLocation): void {
  const params: HowItWorksClickParams = { location };
  sendGAEvent('event', 'how_it_works_click', params);
}

/**
 * Fired when the user clicks an active "Explorar solución" button.
 * Must NOT be called for disabled cards (url === "").
 *
 * @param solutionType - "barbershop" | "beauty"
 * @param destination  - URL pathname only (e.g. "/reservar/barberia-central").
 */
export function trackSolutionExploreClick(
  solutionType: SolutionType,
  destination: string
): void {
  const params: SolutionExploreClickParams = {
    solution_type: solutionType,
    destination,
  };
  sendGAEvent('event', 'solution_explore_click', params);
}
