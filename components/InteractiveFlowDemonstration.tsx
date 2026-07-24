"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Clock, CheckCircle2, ArrowRight, Smartphone, Monitor, UserCheck, RotateCcw, Sparkles, AlertTriangle } from 'lucide-react';

interface AgendaItem {
  id: string;
  service: string;
  staff: string;
  time: string;
  client: string;
  price: string;
  status: string;
  isNew?: boolean;
}

export const InteractiveFlowDemonstration: React.FC = () => {
  const [selectedService, setSelectedService] = useState('Corte y Estilizado');
  const [selectedStaff, setSelectedStaff] = useState('Alejandro M.');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [clientName, setClientName] = useState('Miguel Ángel T.');
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialAgenda: AgendaItem[] = [
    {
      id: 'default-1',
      service: 'Corte y Estilizado',
      staff: 'Alejandro M.',
      time: '11:00 AM',
      client: 'Miguel Ángel T.',
      price: '$25.00',
      status: 'Confirmada',
    },
    {
      id: 'default-2',
      service: 'Tinte + Peinado Especial',
      staff: 'Laura R.',
      time: '01:30 PM',
      client: 'Sofía L.',
      price: '$45.00',
      status: 'En proceso',
    },
    {
      id: 'default-3',
      service: 'Corte Tradicional + Lavado',
      staff: 'Carlos T.',
      time: '04:15 PM',
      client: 'Andrés V.',
      price: '$28.00',
      status: 'Confirmada',
    },
  ];

  const [agendaList, setAgendaList] = useState<AgendaItem[]>(initialAgenda);
  const [bookingFeedbackMessage, setBookingFeedbackMessage] = useState('');
  const [isSuccessState, setIsSuccessState] = useState(false);

  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  const addTimer = (timerId: ReturnType<typeof setTimeout>) => {
    timerRefs.current.push(timerId);
  };

  const clearAllTimers = () => {
    timerRefs.current.forEach((t) => clearTimeout(t));
    timerRefs.current = [];
  };

  useEffect(() => {
    return () => {
      clearAllTimers();
    };
  }, []);

  const services = [
    { name: 'Corte y Estilizado', price: '$25.00' },
    { name: 'Barba & Perfilado', price: '$20.00' },
    { name: 'Tratamiento Capilar', price: '$35.00' },
    { name: 'Servicio Full', price: '$45.00' },
  ];

  const times = ['09:30 AM', '11:00 AM', '01:30 PM', '03:15 PM', '05:00 PM'];

  // Helper to check if a specific staff and time combination is already booked
  const isTimeSlotBooked = (staff: string, time: string): boolean => {
    return agendaList.some(
      (item) => item.staff === staff && item.time === time
    );
  };

  const currentSlotIsOccupied = isTimeSlotBooked(selectedStaff, selectedTime);

  const handleSimulateBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (isSubmitting || isSuccessState) {
      return;
    }

    const trimmedName = clientName.trim();
    if (!trimmedName) {
      setValidationError('Por favor ingresa un nombre para el cliente.');
      return;
    }
    if (!selectedService) {
      setValidationError('Selecciona un servicio.');
      return;
    }
    if (!selectedStaff) {
      setValidationError('Selecciona un colaborador.');
      return;
    }
    if (!selectedTime) {
      setValidationError('Selecciona un horario.');
      return;
    }

    if (currentSlotIsOccupied) {
      setValidationError(
        `El horario de las ${selectedTime} ya está reservado para ${selectedStaff}. Por favor selecciona otro horario o colaborador.`
      );
      return;
    }

    setValidationError('');
    setIsSubmitting(true);

    // Simulate short processing to avoid instant double-click
    const processTimer = setTimeout(() => {
      const matchedService = services.find((s) => s.name === selectedService);
      const calculatedPrice = matchedService ? matchedService.price : '$25.00';

      const newBooking: AgendaItem = {
        id: `booking-${Date.now()}`,
        service: selectedService,
        staff: selectedStaff,
        time: selectedTime,
        client: trimmedName,
        price: calculatedPrice,
        status: 'Confirmada',
        isNew: true,
      };

      setAgendaList((prev) => [newBooking, ...prev.map((item) => ({ ...item, isNew: false }))]);
      setIsSubmitting(false);
      setIsSuccessState(true);
      setBookingFeedbackMessage(`Reserva agregada a la agenda de ${selectedStaff}`);

      // Revert success state on button after 3.5 seconds
      const successTimer = setTimeout(() => {
        setIsSuccessState(false);
      }, 3500);
      addTimer(successTimer);

      // Clear feedback message after 5 seconds
      const feedbackTimer = setTimeout(() => {
        setBookingFeedbackMessage('');
      }, 5000);
      addTimer(feedbackTimer);
    }, 400);

    addTimer(processTimer);
  };

  const handleResetSimulation = () => {
    clearAllTimers();
    setAgendaList(initialAgenda);
    setClientName('Miguel Ángel T.');
    setSelectedService('Corte y Estilizado');
    setSelectedStaff('Alejandro M.');
    setSelectedTime('09:30 AM'); // Pick an unbooked time slot
    setValidationError('');
    setIsSubmitting(false);
    setIsSuccessState(false);
    setBookingFeedbackMessage('Demostración reiniciada.');

    const resetFeedbackTimer = setTimeout(() => {
      setBookingFeedbackMessage('');
    }, 3000);
    addTimer(resetFeedbackTimer);
  };

  return (
    <div className="bg-[#061250] rounded-3xl p-4 sm:p-6 lg:p-8 border border-[#dee5f4] shadow-2xl text-white">
      {/* Explanation Banner */}
      <div className="mb-6 pb-4 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-3 h-3 rounded-full bg-[#1660ff] animate-pulse shrink-0" />
          <h3 className="text-base sm:text-lg font-extrabold text-white">Demostración del Flujo de Reserva</h3>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResetSimulation}
            aria-label="Reiniciar simulación de reserva"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-200 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1.5 rounded-xl transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#1660ff]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar simulación</span>
          </button>
        </div>
      </div>

      {/* Accessible Live Region for confirmation feedback */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {bookingFeedbackMessage}
        {validationError}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Panel: Formulario de Reserva del Cliente */}
        <div className="lg:col-span-5 bg-white text-[#061250] rounded-2xl p-5 sm:p-6 border border-[#dee5f4] shadow-lg">
          <div className="flex items-center justify-between pb-3.5 border-b border-[#dee5f4] mb-5">
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[#1660ff]" />
              <h4 className="font-extrabold text-[#061250] text-base">1. Reserva del Cliente</h4>
            </div>
            <span className="text-xs font-bold text-[#1660ff] bg-[#edf3ff] border border-[#dee5f4] px-2.5 py-0.5 rounded-full">
              Vista Cliente
            </span>
          </div>

          <form onSubmit={handleSimulateBooking} className="space-y-4">
            {validationError && (
              <div
                role="alert"
                className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-bold text-rose-700 flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{validationError}</span>
              </div>
            )}

            <div>
              <label htmlFor="input-client-name" className="block text-xs font-extrabold text-[#061250] mb-1.5">
                Nombre del Cliente <span className="text-rose-500">*</span>
              </label>
              <input
                id="input-client-name"
                type="text"
                value={clientName}
                maxLength={100}
                onChange={(e) => {
                  setClientName(e.target.value);
                  if (validationError) setValidationError('');
                }}
                aria-label="Nombre del cliente"
                aria-required="true"
                className="w-full bg-[#f7f9ff] border border-[#dee5f4] rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#061250] placeholder:text-[#657291] focus:outline-hidden focus:ring-2 focus:ring-[#1660ff]"
                placeholder="Escribe un nombre..."
              />
            </div>

            <fieldset className="border-0 p-0 m-0">
              <legend className="block text-xs font-extrabold text-[#061250] mb-1.5">
                Servicio Deseado <span className="text-rose-500">*</span>
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {services.map((svc) => (
                  <button
                    key={svc.name}
                    type="button"
                    aria-pressed={selectedService === svc.name}
                    onClick={() => {
                      setSelectedService(svc.name);
                      if (validationError) setValidationError('');
                    }}
                    aria-label={`Seleccionar servicio ${svc.name}`}
                    className={`text-xs p-3 rounded-xl border font-bold text-left transition-all cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] ${
                      selectedService === svc.name
                        ? 'bg-[#1660ff] text-white border-[#1660ff] shadow-sm'
                        : 'bg-[#f7f9ff] text-[#061250] border-[#dee5f4] hover:bg-[#edf3ff]'
                    }`}
                  >
                    <div className="font-extrabold">{svc.name}</div>
                    <div className={`mt-0.5 ${selectedService === svc.name ? 'text-blue-100' : 'text-[#475467]'}`}>
                      {svc.price}
                    </div>
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="select-collaborator" className="block text-xs font-extrabold text-[#061250] mb-1.5">
                Colaborador Preferido <span className="text-rose-500">*</span>
              </label>
              <select
                id="select-collaborator"
                value={selectedStaff}
                onChange={(e) => {
                  setSelectedStaff(e.target.value);
                  if (validationError) setValidationError('');
                }}
                aria-label="Seleccionar colaborador"
                className="w-full bg-[#f7f9ff] border border-[#dee5f4] rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-[#061250] focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] cursor-pointer"
              >
                <option value="Alejandro M.">Alejandro M. (Barbería)</option>
                <option value="Laura R.">Laura R. (Estilista Senior)</option>
                <option value="Carlos T.">Carlos T. (Especialista Capilar)</option>
              </select>
            </div>

            <fieldset className="border-0 p-0 m-0">
              <legend className="block text-xs font-extrabold text-[#061250] mb-1.5">
                Horario Disponible <span className="text-rose-500">*</span>
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {times.map((t) => {
                  const occupied = isTimeSlotBooked(selectedStaff, t);
                  const isSelected = selectedTime === t;

                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={isSelected}
                      aria-disabled={occupied}
                      disabled={occupied}
                      onClick={() => {
                        if (!occupied) {
                          setSelectedTime(t);
                          if (validationError) setValidationError('');
                        }
                      }}
                      aria-label={
                        occupied
                          ? `Horario ${t} no disponible para ${selectedStaff}`
                          : `Seleccionar horario ${t}`
                      }
                      className={`text-xs py-2 px-1 rounded-lg border font-bold text-center transition-all focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] ${
                        occupied
                          ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60'
                          : isSelected
                          ? 'bg-[#061250] text-white border-[#061250] cursor-pointer'
                          : 'bg-[#f7f9ff] text-[#061250] border-[#dee5f4] hover:bg-[#edf3ff] cursor-pointer'
                      }`}
                    >
                      <div>{t}</div>
                      {occupied && (
                        <span className="text-[9px] font-bold text-rose-600 block mt-0.5 uppercase tracking-tight">
                          No disponible
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {currentSlotIsOccupied && (
              <p className="text-[11px] font-bold text-rose-600 flex items-center gap-1.5 bg-rose-50 p-2 rounded-lg border border-rose-200">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>Horario no disponible para este colaborador.</span>
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || currentSlotIsOccupied}
              aria-label={isSuccessState ? 'Reserva confirmada' : 'Confirmar reserva'}
              className={`w-full mt-3 font-bold text-sm py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-[#1660ff] ${
                isSubmitting || currentSlotIsOccupied
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                  : isSuccessState
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                  : 'bg-[#1660ff] hover:bg-[#0c4edf] text-white cursor-pointer'
              }`}
            >
              {isSubmitting ? (
                <span>Procesando reserva...</span>
              ) : isSuccessState ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-white" />
                  <span>Reserva confirmada</span>
                </>
              ) : (
                <>
                  <span>Confirmar reserva</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Panel: Agenda del Día en Tiempo Real */}
        <div className="lg:col-span-7 bg-[#081754] rounded-2xl p-5 sm:p-6 border border-white/20 shadow-lg text-white flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center justify-between pb-3.5 border-b border-white/20 mb-4">
              <div className="flex items-center gap-2">
                <Monitor className="w-5 h-5 text-blue-300" />
                <h4 className="font-extrabold text-white text-base">2. Agenda del Día Reflejada</h4>
              </div>
              <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Sincronización Inmediata
              </span>
            </div>

            {/* Notification Banner */}
            {bookingFeedbackMessage && (
              <div className="mb-4 p-3.5 bg-emerald-500/25 border border-emerald-400/50 rounded-xl text-xs text-emerald-100 flex items-center gap-2.5 animate-in fade-in duration-200">
                <Sparkles className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="font-bold">{bookingFeedbackMessage}</span>
              </div>
            )}

            {/* Agenda items list */}
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {agendaList.map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border transition-all ${
                    item.isNew
                      ? 'bg-emerald-500/25 border-emerald-400 ring-2 ring-emerald-400/40 shadow-lg'
                      : 'bg-white/10 border-white/15 hover:bg-white/15'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-blue-300" />
                      <span className="text-xs font-black text-white">{item.time}</span>
                      {item.isNew && (
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-400 text-[#061250]">
                          ¡Nueva Cita!
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold text-blue-100">
                      Colaborador: <strong className="text-white font-extrabold">{item.staff}</strong>
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <h5 className="text-sm font-extrabold text-white">{item.service}</h5>
                      <p className="text-xs text-blue-100 font-medium">
                        Cliente: <strong className="text-white">{item.client}</strong>
                      </p>
                    </div>
                    <span className="text-xs font-black text-emerald-300 bg-emerald-500/25 border border-emerald-400/40 px-2.5 py-1 rounded-lg">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-white/20 text-xs text-blue-100 font-medium flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-[#1660ff] shrink-0" />
            <span>Al confirmar, la reserva aparece inmediatamente asignada en la agenda operativa.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

