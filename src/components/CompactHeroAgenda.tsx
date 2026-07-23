import React from 'react';
import { Calendar, Clock, User, CheckCircle2, RefreshCw, AlertCircle } from 'lucide-react';

export const CompactHeroAgenda: React.FC = () => {
  const appointments = [
    {
      time: '09:00 AM',
      service: 'Corte y Perfilado de Barba',
      client: 'Carlos Mendoza',
      staff: 'Alejandro M.',
      price: '$25.00',
      status: 'Confirmada',
      statusBg: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/50',
      icon: CheckCircle2,
    },
    {
      time: '10:30 AM',
      service: 'Estilizado & Lavado Capilar',
      client: 'Roberto S.',
      staff: 'Laura R.',
      price: '$35.00',
      status: 'En proceso',
      statusBg: 'bg-blue-500/25 text-blue-200 border-blue-400/50 animate-pulse',
      icon: RefreshCw,
    },
    {
      time: '11:45 AM',
      service: 'Corte Masculino Premium',
      client: 'Fernando G.',
      staff: 'Alejandro M.',
      price: '$28.00',
      status: 'Confirmada',
      statusBg: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/50',
      icon: CheckCircle2,
    },
    {
      time: '01:15 PM',
      service: 'Tratamiento de Barba & Spa',
      client: 'Javier D.',
      staff: 'Carlos T.',
      price: '$30.00',
      status: 'Pendiente',
      statusBg: 'bg-amber-500/25 text-amber-200 border-amber-400/50',
      icon: AlertCircle,
    },
    {
      time: '02:30 PM',
      service: 'Servicio Completo Deluxe',
      client: 'Mateo R.',
      staff: 'Laura R.',
      price: '$50.00',
      status: 'Confirmada',
      statusBg: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/50',
      icon: CheckCircle2,
    },
    {
      time: '04:00 PM',
      service: 'Corte & Peinado de Gala',
      client: 'David M.',
      staff: 'Alejandro M.',
      price: '$32.00',
      status: 'Confirmada',
      statusBg: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/50',
      icon: CheckCircle2,
    },
  ];

  return (
    <div
      aria-label="Vista operativa del día"
      className="bg-[#081754] border border-white/20 rounded-2xl p-4 sm:p-5 shadow-2xl text-white max-w-full overflow-hidden"
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-white/20 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#1660ff] flex items-center justify-center text-white shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-extrabold text-white tracking-wide">Agenda del Día</span>
              {/* Discrete required label */}
              <span className="text-[11px] font-bold text-blue-100 bg-[#1660ff]/40 border border-[#1660ff]/60 px-2.5 py-0.5 rounded-full">
                Vista operativa del día
              </span>
            </div>
            <p className="text-xs text-blue-100 font-semibold mt-0.5">6 citas agendadas • 3 colaboradores</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-1 rounded-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>En línea</span>
        </div>
      </div>

      {/* Internal Scrollable Agenda Container */}
      <div
        tabIndex={0}
        role="region"
        aria-label="Listado de citas del día con desplazamiento vertical"
        className="max-h-[360px] overflow-y-auto pr-2 space-y-3 focus:outline-hidden focus:ring-2 focus:ring-[#1660ff] rounded-xl scrollbar-thin scrollbar-thumb-white/30 hover:scrollbar-thumb-white/50"
      >
        {appointments.map((item, idx) => {
          const StatusIcon = item.icon;
          return (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-white/10 border border-white/15 hover:bg-white/15 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
            >
              <div className="flex items-start gap-3">
                <div className="flex items-center gap-1 text-xs font-black text-blue-200 bg-white/15 px-2.5 py-1 rounded-md shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-blue-300" />
                  <span>{item.time}</span>
                </div>

                <div>
                  <h4 className="text-sm font-extrabold text-white leading-tight">{item.service}</h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-blue-100 mt-1 font-semibold">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-blue-300 shrink-0" />
                      <span>{item.client}</span>
                    </span>
                    <span>•</span>
                    <span>Atiende: <strong className="text-white font-extrabold">{item.staff}</strong></span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-white/15">
                <span className="text-xs font-extrabold text-white bg-white/15 border border-white/20 px-2.5 py-1 rounded-md">
                  {item.price}
                </span>

                <span
                  className={`text-xs font-extrabold px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${item.statusBg}`}
                >
                  <StatusIcon className="w-3.5 h-3.5" />
                  <span>{item.status}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
