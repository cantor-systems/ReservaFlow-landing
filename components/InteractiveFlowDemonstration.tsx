"use client";

import React, { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  Clock,
  User,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Scissors,
  Stethoscope,
  Activity,
  CalendarPlus,
} from 'lucide-react';

type SectorId = 'peluqueria' | 'barberia' | 'dental' | 'fisioterapia';
type AppointmentStatus = 'Confirmada' | 'En proceso' | 'Pendiente';

interface AgendaItem {
  readonly id: string;
  readonly time: string;
  readonly service: string;
  readonly client: string;
  readonly professional: string;
  readonly status: AppointmentStatus;
}

interface SectorScenario {
  readonly id: SectorId;
  readonly label: string;
  readonly icon: typeof Sparkles;
  readonly defaultClient: string;
  readonly services: readonly string[];
  readonly professionals: readonly string[];
  readonly initialAppointments: readonly AgendaItem[];
}

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
] as const;

const STATUS_STYLES: Record<
  AppointmentStatus,
  { badgeClass: string; icon: typeof CheckCircle2 }
> = {
  Confirmada: {
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    icon: CheckCircle2,
  },
  'En proceso': {
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    icon: RefreshCw,
  },
  Pendiente: {
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: AlertCircle,
  },
};

const SCENARIOS: readonly SectorScenario[] = [
  {
    id: 'peluqueria',
    label: 'Peluquería',
    icon: Sparkles,
    defaultClient: 'Valeria Ramos',
    services: [
      'Corte de cabello',
      'Coloración',
      'Peinado',
      'Tratamiento capilar',
    ],
    professionals: ['Laura Méndez', 'Camila Ortiz', 'Sofía Vega'],
    initialAppointments: [
      {
        id: 'pel-1',
        time: '10:30 AM',
        service: 'Coloración',
        client: 'Mariana Ruiz',
        professional: 'Laura Méndez',
        status: 'Confirmada',
      },
      {
        id: 'pel-2',
        time: '12:00 PM',
        service: 'Peinado',
        client: 'Andrea Soto',
        professional: 'Camila Ortiz',
        status: 'En proceso',
      },
      {
        id: 'pel-3',
        time: '03:30 PM',
        service: 'Tratamiento capilar',
        client: 'Daniela Cruz',
        professional: 'Sofía Vega',
        status: 'Pendiente',
      },
    ],
  },
  {
    id: 'barberia',
    label: 'Barbería',
    icon: Scissors,
    defaultClient: 'Carlos Herrera',
    services: [
      'Corte clásico',
      'Perfilado de barba',
      'Corte y barba',
      'Afeitado tradicional',
    ],
    professionals: ['Alejandro Morales', 'Diego Torres', 'Mateo Silva'],
    initialAppointments: [
      {
        id: 'bar-1',
        time: '10:30 AM',
        service: 'Corte y barba',
        client: 'Fernando Gil',
        professional: 'Alejandro Morales',
        status: 'Confirmada',
      },
      {
        id: 'bar-2',
        time: '12:00 PM',
        service: 'Perfilado de barba',
        client: 'Roberto Peña',
        professional: 'Diego Torres',
        status: 'En proceso',
      },
      {
        id: 'bar-3',
        time: '03:30 PM',
        service: 'Afeitado tradicional',
        client: 'Javier Luna',
        professional: 'Mateo Silva',
        status: 'Pendiente',
      },
    ],
  },
  {
    id: 'dental',
    label: 'Dental',
    icon: Stethoscope,
    defaultClient: 'Lucía Mendoza',
    services: [
      'Consulta inicial',
      'Limpieza dental',
      'Consulta de revisión',
      'Valoración dental',
    ],
    professionals: [
      'Dra. Elena Vargas',
      'Dr. Ricardo Navarro',
      'Dra. Paula Castro',
    ],
    initialAppointments: [
      {
        id: 'den-1',
        time: '10:30 AM',
        service: 'Limpieza dental',
        client: 'Jorge Díaz',
        professional: 'Dra. Elena Vargas',
        status: 'Confirmada',
      },
      {
        id: 'den-2',
        time: '12:00 PM',
        service: 'Consulta de revisión',
        client: 'Ana Torres',
        professional: 'Dr. Ricardo Navarro',
        status: 'En proceso',
      },
      {
        id: 'den-3',
        time: '03:30 PM',
        service: 'Valoración dental',
        client: 'Raúl Campos',
        professional: 'Dra. Paula Castro',
        status: 'Pendiente',
      },
    ],
  },
  {
    id: 'fisioterapia',
    label: 'Fisioterapia',
    icon: Activity,
    defaultClient: 'Gabriel Ríos',
    services: [
      'Valoración inicial',
      'Sesión de fisioterapia',
      'Rehabilitación',
      'Sesión de seguimiento',
    ],
    professionals: [
      'Lic. Marcos Delgado',
      'Lic. Renata Flores',
      'Lic. Hugo Paredes',
    ],
    initialAppointments: [
      {
        id: 'fis-1',
        time: '10:30 AM',
        service: 'Sesión de fisioterapia',
        client: 'Patricia León',
        professional: 'Lic. Marcos Delgado',
        status: 'Confirmada',
      },
      {
        id: 'fis-2',
        time: '12:00 PM',
        service: 'Rehabilitación',
        client: 'Sergio Molina',
        professional: 'Lic. Renata Flores',
        status: 'En proceso',
      },
      {
        id: 'fis-3',
        time: '03:30 PM',
        service: 'Sesión de seguimiento',
        client: 'Claudia Vera',
        professional: 'Lic. Hugo Paredes',
        status: 'Pendiente',
      },
    ],
  },
];

function getTimeIndex(time: string): number {
  const index = TIME_SLOTS.indexOf(time as (typeof TIME_SLOTS)[number]);
  return index === -1 ? TIME_SLOTS.length : index;
}

function sortChronologically(items: readonly AgendaItem[]): AgendaItem[] {
  return [...items].sort((a, b) => getTimeIndex(a.time) - getTimeIndex(b.time));
}

function findFirstAvailableSlot(
  appointments: readonly AgendaItem[],
  professional: string
): string {
  const available = TIME_SLOTS.find(
    (slot) =>
      !appointments.some(
        (item) => item.professional === professional && item.time === slot
      )
  );
  return available ?? '';
}

export const InteractiveFlowDemonstration: React.FC = () => {
  const defaultScenario = SCENARIOS[0];
  const initialSortedAgenda = sortChronologically(
    defaultScenario.initialAppointments
  );

  const [activeSectorId, setActiveSectorId] = useState<SectorId>(
    defaultScenario.id
  );
  const [agendaList, setAgendaList] = useState<AgendaItem[]>(initialSortedAgenda);
  const [clientName, setClientName] = useState<string>(
    defaultScenario.defaultClient
  );
  const [selectedService, setSelectedService] = useState<string>(
    defaultScenario.services[0]
  );
  const [selectedProfessional, setSelectedProfessional] = useState<string>(
    defaultScenario.professionals[0]
  );
  const [selectedTime, setSelectedTime] = useState<string>(() =>
    findFirstAvailableSlot(
      initialSortedAgenda,
      defaultScenario.professionals[0]
    )
  );
  const [validationError, setValidationError] = useState<string>('');
  const [confirmationMessage, setConfirmationMessage] = useState<string>('');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);
  const bookingCounterRef = useRef<number>(1);
  const agendaScrollRef = useRef<HTMLDivElement>(null);

  const activeScenario =
    SCENARIOS.find((item) => item.id === activeSectorId) ?? SCENARIOS[0];

  const clearPendingTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const scheduleTimer = (callback: () => void, delayMs: number) => {
    const id = window.setTimeout(callback, delayMs);
    timersRef.current.push(id);
  };

  useEffect(() => {
    return () => {
      clearPendingTimers();
    };
  }, []);

  // Keep newly added chronological appointment perceptible inside the internal agenda scroll container
  useEffect(() => {
    if (!highlightedId || !agendaScrollRef.current) return;
    const container = agendaScrollRef.current;
    const target = container.querySelector<HTMLElement>(
      `[data-booking-id="${highlightedId}"]`
    );
    if (!target) return;

    const targetTop = target.offsetTop;
    const targetBottom = targetTop + target.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;

    if (targetTop < viewTop || targetBottom > viewBottom) {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      container.scrollTo({
        top: Math.max(0, targetTop - 12),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [highlightedId]);

  const isSlotOccupied = (professional: string, time: string): boolean => {
    return agendaList.some(
      (item) => item.professional === professional && item.time === time
    );
  };

  const hasAvailableSlots = TIME_SLOTS.some(
    (slot) => !isSlotOccupied(selectedProfessional, slot)
  );
  const currentSlotOccupied =
    selectedTime !== '' && isSlotOccupied(selectedProfessional, selectedTime);

  const applyScenarioState = (scenario: SectorScenario, feedback = '') => {
    clearPendingTimers();
    const sorted = sortChronologically(scenario.initialAppointments);
    const defaultProf = scenario.professionals[0];
    const firstSlot = findFirstAvailableSlot(sorted, defaultProf);

    setActiveSectorId(scenario.id);
    setAgendaList(sorted);
    setClientName(scenario.defaultClient);
    setSelectedService(scenario.services[0]);
    setSelectedProfessional(defaultProf);
    setSelectedTime(firstSlot);
    setValidationError('');
    setHighlightedId(null);
    setConfirmationMessage(feedback);

    if (agendaScrollRef.current) {
      agendaScrollRef.current.scrollTop = 0;
    }

    if (feedback) {
      scheduleTimer(() => setConfirmationMessage(''), 3000);
    }
  };

  const handleSectorChange = (scenario: SectorScenario) => {
    if (scenario.id === activeSectorId) return;
    applyScenarioState(scenario);
  };

  const handleProfessionalChange = (nextProfessional: string) => {
    setSelectedProfessional(nextProfessional);
    setValidationError('');
    setConfirmationMessage('');

    if (
      !selectedTime ||
      isSlotOccupied(nextProfessional, selectedTime)
    ) {
      setSelectedTime(findFirstAvailableSlot(agendaList, nextProfessional));
    }
  };

  const handleResetSimulation = () => {
    applyScenarioState(
      activeScenario,
      `Simulación de ${activeScenario.label} reiniciada.`
    );
  };

  const handleConfirmBooking = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = clientName.trim();
    if (!trimmedName) {
      setValidationError('Ingresa un nombre para registrar la cita ilustrativa.');
      return;
    }

    if (!hasAvailableSlots) {
      setValidationError(
        `No quedan horarios disponibles para ${selectedProfessional}. Selecciona otro profesional o reinicia la simulación.`
      );
      return;
    }

    if (!selectedTime || currentSlotOccupied) {
      setValidationError(
        `El horario seleccionado ya está ocupado para ${selectedProfessional}. Elige otro horario disponible.`
      );
      return;
    }

    clearPendingTimers();
    setValidationError('');

    const newId = `sim-${activeScenario.id}-${bookingCounterRef.current++}`;
    const newBooking: AgendaItem = {
      id: newId,
      time: selectedTime,
      service: selectedService,
      client: trimmedName,
      professional: selectedProfessional,
      status: 'Confirmada',
    };

    const nextAgenda = sortChronologically([...agendaList, newBooking]);
    const nextSlot = findFirstAvailableSlot(nextAgenda, selectedProfessional);

    setAgendaList(nextAgenda);
    setSelectedTime(nextSlot);
    setHighlightedId(newId);
    setConfirmationMessage(
      `Cita registrada para ${trimmedName} a las ${newBooking.time} con ${selectedProfessional}.`
    );

    scheduleTimer(() => {
      setHighlightedId(null);
    }, 4500);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Block 2 — Multisector Selector */}
      <div
        role="group"
        aria-label="Seleccionar sector de demostración"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
      >
        {SCENARIOS.map((scenario) => {
          const Icon = scenario.icon;
          const isActive = scenario.id === activeSectorId;

          return (
            <button
              key={scenario.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSectorChange(scenario)}
              className={`inline-flex items-center justify-center gap-2.5 min-h-rf-touch px-3.5 py-2.5 rounded-rf-card border text-sm font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2 ${
                isActive
                  ? 'bg-rf-surface border-rf-primary ring-1 ring-rf-primary text-rf-primary shadow-xs'
                  : 'bg-rf-surface/75 border-rf-border text-rf-foreground hover:bg-rf-surface hover:border-rf-primary/50'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-rf-primary' : 'text-rf-muted-foreground'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">{scenario.label}</span>
              {isActive && (
                <span
                  className="w-1.5 h-1.5 rounded-full bg-rf-accent shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Block 3 — Interactive Booking & Agenda Simulator */}
      <div className="space-y-4">
        {/* Simulator Context Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-rf-foreground bg-rf-surface border border-rf-border px-3 py-1.5 rounded-full">
            <span
              className="w-2 h-2 rounded-full bg-rf-accent shrink-0"
              aria-hidden="true"
            />
            <span>Simulación interactiva · {activeScenario.label}</span>
          </div>

          <button
            type="button"
            onClick={handleResetSimulation}
            className="inline-flex items-center gap-1.5 min-h-rf-touch px-3.5 py-2 rounded-rf-control bg-rf-surface border border-rf-border text-xs sm:text-sm font-medium text-rf-foreground hover:border-rf-primary hover:text-rf-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Reiniciar simulación</span>
          </button>
        </div>

        {/* Accessible Live Region */}
        <div aria-live="polite" aria-atomic="true" className="sr-only">
          {confirmationMessage || validationError}
        </div>

        {/* Two-Panel Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* Left Panel — Reserva del cliente */}
          <div className="lg:col-span-5 bg-rf-surface border border-rf-border rounded-rf-module p-5 sm:p-6 shadow-xs">
            <div className="flex items-center justify-between gap-2 pb-3.5 mb-5 border-b border-rf-border">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-rf-control bg-rf-surface-subtle border border-rf-border flex items-center justify-center text-rf-primary shrink-0">
                  <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-rf-foreground leading-tight">
                  Reserva del cliente
                </h3>
              </div>
              <span className="text-[11px] font-medium text-rf-muted-foreground bg-rf-surface-subtle border border-rf-border px-2.5 py-1 rounded-full shrink-0">
                Paso 1
              </span>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4" noValidate>
              {validationError && (
                <div
                  role="alert"
                  className="p-3 rounded-rf-control bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800 flex items-start gap-2"
                >
                  <AlertTriangle
                    className="w-4 h-4 text-rose-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Client Name */}
              <div>
                <label
                  htmlFor="rf-demo-client-name"
                  className="block text-xs font-semibold text-rf-foreground mb-1.5"
                >
                  Nombre del cliente
                </label>
                <input
                  id="rf-demo-client-name"
                  type="text"
                  value={clientName}
                  maxLength={80}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    if (validationError) setValidationError('');
                  }}
                  placeholder="Ej. Valeria Ramos"
                  className="w-full min-h-rf-touch bg-rf-surface border border-rf-border rounded-rf-control px-3.5 py-2 text-sm font-medium text-rf-foreground placeholder:text-rf-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1"
                />
              </div>

              {/* Service Selection */}
              <fieldset className="border-0 p-0 m-0">
                <legend className="block text-xs font-semibold text-rf-foreground mb-1.5">
                  Servicio
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {activeScenario.services.map((service) => {
                    const isSelected = selectedService === service;
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedService(service);
                          if (validationError) setValidationError('');
                        }}
                        className={`min-h-rf-touch px-3 py-2 rounded-rf-control border text-left text-xs sm:text-[13px] font-medium leading-snug transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 ${
                          isSelected
                            ? 'bg-rf-primary text-rf-primary-foreground border-rf-primary font-semibold'
                            : 'bg-rf-surface-subtle/60 text-rf-foreground border-rf-border hover:bg-rf-surface-subtle hover:border-rf-primary/50'
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Professional Selection */}
              <div>
                <label
                  htmlFor="rf-demo-professional"
                  className="block text-xs font-semibold text-rf-foreground mb-1.5"
                >
                  Profesional
                </label>
                <select
                  id="rf-demo-professional"
                  value={selectedProfessional}
                  onChange={(e) => handleProfessionalChange(e.target.value)}
                  className="w-full min-h-rf-touch bg-rf-surface border border-rf-border rounded-rf-control px-3.5 py-2 text-sm font-medium text-rf-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1"
                >
                  {activeScenario.professionals.map((professional) => (
                    <option key={professional} value={professional}>
                      {professional}
                    </option>
                  ))}
                </select>
              </div>

              {/* Time Slot Selection */}
              <fieldset className="border-0 p-0 m-0">
                <legend className="block text-xs font-semibold text-rf-foreground mb-1.5">
                  Horario disponible
                </legend>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const occupied = isSlotOccupied(selectedProfessional, slot);
                    const isSelected = !occupied && selectedTime === slot;

                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={occupied}
                        aria-pressed={isSelected}
                        aria-disabled={occupied}
                        aria-label={
                          occupied
                            ? `Horario ${slot} ocupado para ${selectedProfessional}`
                            : `Seleccionar horario ${slot}`
                        }
                        onClick={() => {
                          if (!occupied) {
                            setSelectedTime(slot);
                            if (validationError) setValidationError('');
                          }
                        }}
                        className={`min-h-rf-touch px-2 py-1.5 rounded-rf-control border text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 ${
                          occupied
                            ? 'bg-rf-surface-subtle text-rf-muted-foreground border-rf-border cursor-not-allowed opacity-70'
                            : isSelected
                            ? 'bg-rf-surface-dark text-rf-primary-foreground border-rf-surface-dark font-semibold cursor-pointer'
                            : 'bg-rf-surface text-rf-foreground border-rf-border hover:border-rf-primary hover:text-rf-primary cursor-pointer'
                        }`}
                      >
                        <span className="block text-xs font-semibold tabular-nums">
                          {slot}
                        </span>
                        {occupied && (
                          <span className="block text-[10px] font-medium text-rf-muted-foreground mt-0.5">
                            Ocupado
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {!hasAvailableSlots && (
                <p className="p-3 rounded-rf-control bg-amber-50 border border-amber-200 text-xs font-medium text-amber-900 flex items-start gap-2">
                  <AlertCircle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Todos los horarios de esta simulación están ocupados para{' '}
                    {selectedProfessional}. Selecciona otro profesional o
                    reinicia la simulación.
                  </span>
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!hasAvailableSlots || !selectedTime || currentSlotOccupied}
                className={`group w-full inline-flex items-center justify-center gap-2 min-h-rf-touch px-5 py-3 rounded-rf-control text-sm font-semibold transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2 ${
                  !hasAvailableSlots || !selectedTime || currentSlotOccupied
                    ? 'bg-rf-surface-subtle text-rf-muted-foreground border border-rf-border cursor-not-allowed'
                    : 'bg-rf-primary text-rf-primary-foreground hover:opacity-90 active:opacity-95 cursor-pointer'
                }`}
              >
                <span>Confirmar reserva</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>

              {/* Inline Confirmation near form (immediately visible on mobile without page jump) */}
              {confirmationMessage && (
                <div
                  role="status"
                  className="p-3 rounded-rf-control bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900 flex items-start gap-2"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{confirmationMessage}</span>
                </div>
              )}
            </form>
          </div>

          {/* Right Panel — Agenda del día (reusing CompactHeroAgenda Fluid Technology patterns) */}
          <div className="lg:col-span-7 bg-rf-surface border border-rf-border rounded-rf-module p-5 sm:p-6 shadow-xs">
            {/* Agenda Header */}
            <div className="flex flex-wrap items-start justify-between gap-2.5 pb-3.5 mb-4 border-b border-rf-border">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-rf-control bg-rf-surface-subtle border border-rf-border flex items-center justify-center text-rf-primary shrink-0">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-rf-foreground leading-tight">
                    Agenda del día
                  </h3>
                  <p className="text-xs text-rf-muted-foreground font-medium mt-0.5">
                    {agendaList.length}{' '}
                    {agendaList.length === 1
                      ? 'cita agendada'
                      : 'citas agendadas'}{' '}
                    · {activeScenario.professionals.length} profesionales
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center text-[11px] font-medium text-rf-muted-foreground bg-rf-surface-subtle border border-rf-border px-2.5 py-1 rounded-full shrink-0">
                Vista ilustrativa
              </span>
            </div>

            {/* Scrollable Semantic Agenda Region */}
            <div
              ref={agendaScrollRef}
              tabIndex={0}
              role="region"
              aria-label="Listado de citas del día con desplazamiento vertical"
              className="relative max-h-[430px] overflow-y-auto pr-1 rounded-rf-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
            >
              <ol className="space-y-2.5">
                {agendaList.map((item) => {
                  const { badgeClass, icon: StatusIcon } =
                    STATUS_STYLES[item.status];
                  const isHighlighted = item.id === highlightedId;

                  return (
                    <li
                      key={item.id}
                      data-booking-id={item.id}
                      className={`p-3.5 rounded-rf-card border transition-colors duration-200 ${
                        isHighlighted
                          ? 'bg-emerald-50/70 border-rf-primary ring-1 ring-rf-primary/30'
                          : 'bg-rf-surface-subtle/60 border-rf-border hover:bg-rf-surface-subtle'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
                        {/* Primary Info: Time -> Service -> Client & Professional */}
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rf-primary bg-rf-surface border border-rf-border px-2 py-0.5 rounded-rf-control">
                              <Clock
                                className="w-3.5 h-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="tabular-nums">{item.time}</span>
                            </span>

                            {isHighlighted && (
                              <span className="inline-flex items-center text-[11px] font-semibold text-rf-primary bg-rf-surface border border-rf-primary/30 px-2 py-0.5 rounded-full">
                                Nueva cita
                              </span>
                            )}
                          </div>

                          <p className="text-sm font-semibold text-rf-foreground leading-snug">
                            {item.service}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-rf-muted-foreground">
                            <span className="inline-flex items-center gap-1 text-rf-foreground font-medium">
                              <User
                                className="w-3.5 h-3.5 text-rf-muted-foreground shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item.client}</span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              Atiende:{' '}
                              <span className="font-medium text-rf-foreground">
                                {item.professional}
                              </span>
                            </span>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="flex items-center sm:justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-rf-border shrink-0">
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border ${badgeClass}`}
                          >
                            <StatusIcon
                              className="w-3.5 h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item.status}</span>
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>

      {/* Block 4 — Transparent Illustrative Disclaimer */}
      <p className="text-center text-xs sm:text-sm text-rf-foreground/75">
        Demostración ilustrativa con datos ficticios. No realiza reservas reales.
      </p>
    </div>
  );
};

