import React from 'react';
import { CalendarDays, Users, UserCheck, Tag } from 'lucide-react';

const SCHEDULE_PREVIEW = [
  {
    time: '09:00',
    dayLabel: 'Lun',
    title: 'Corte clásico',
    professional: 'Alejandro M.',
    tone: 'teal' as const,
  },
  {
    time: '11:00',
    dayLabel: 'Mar',
    title: 'Consulta inicial',
    professional: 'Dra. Elena V.',
    tone: 'emerald' as const,
  },
  {
    time: '13:00',
    dayLabel: 'Mié',
    title: 'Sesión de fisioterapia',
    professional: 'Lic. Marcos D.',
    tone: 'neutral' as const,
  },
] as const;

const CLIENTS_PREVIEW = [
  { initials: 'VR', name: 'Valeria Ramos', tag: 'Cita programada' },
  { initials: 'CH', name: 'Carlos Herrera', tag: 'Registro activo' },
  { initials: 'LM', name: 'Lucía Mendoza', tag: 'Nuevo contacto' },
] as const;

const TEAM_PREVIEW = [
  { initials: 'LM', name: 'Laura Méndez', assignment: 'Turno matutino' },
  { initials: 'AM', name: 'Alejandro Morales', assignment: 'Agenda del día' },
  { initials: 'EV', name: 'Dra. Elena Vargas', assignment: 'Consultorio 2' },
] as const;

const SERVICE_CATEGORIES = [
  {
    category: 'Cabello y barbería',
    items: ['Corte clásico', 'Coloración', 'Perfilado de barba'],
  },
  {
    category: 'Salud y bienestar',
    items: ['Consulta inicial', 'Limpieza dental', 'Rehabilitación'],
  },
] as const;

export const CoreFeatures: React.FC = () => {
  return (
    <section className="py-12 sm:py-14 lg:py-16 bg-rf-surface-subtle border-b border-rf-border font-rf-sans text-rf-foreground">
      <div className="max-w-rf mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-2xl mb-8 sm:mb-10 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-rf-primary">
            TU NEGOCIO EN UN SOLO LUGAR
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.02em] leading-tight text-rf-foreground text-balance">
            Todo lo que necesitas para organizar tu negocio.
          </h2>
          <p className="text-base text-rf-foreground/80 leading-relaxed">
            Una plataforma que reúne las herramientas esenciales para administrar tus citas, clientes, colaboradores y servicios.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Module 1 — Agenda y citas (Protagonist, 7 cols, White surface) */}
          <article className="lg:col-span-7 bg-rf-surface border border-rf-border rounded-rf-module p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-rf-primary">
                  <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Agenda y citas</span>
                </div>
                <h3 className="text-xl font-semibold text-rf-foreground leading-snug">
                  Tu agenda, bajo control.
                </h3>
                <p className="text-sm text-rf-muted-foreground leading-relaxed max-w-md">
                  Consulta y organiza las citas de tu negocio desde un mismo lugar.
                </p>
              </div>
              <span className="text-[11px] font-medium text-rf-muted-foreground bg-rf-surface-subtle border border-rf-border px-2.5 py-1 rounded-full shrink-0">
                Vista ilustrativa
              </span>
            </div>

            {/* Compact Illustrative Schedule Representation */}
            <div className="rounded-rf-card bg-rf-surface-subtle/75 border border-rf-border p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-rf-border">
                <span className="text-xs font-semibold text-rf-foreground">
                  Semana en curso
                </span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="px-2 py-0.5 rounded-rf-control text-[11px] font-medium text-rf-foreground/75 bg-rf-surface border border-rf-border">
                    Lun
                  </span>
                  <span className="px-2 py-0.5 rounded-rf-control text-[11px] font-semibold text-rf-primary-foreground bg-rf-primary">
                    Mar
                  </span>
                  <span className="px-2 py-0.5 rounded-rf-control text-[11px] font-medium text-rf-foreground/75 bg-rf-surface border border-rf-border">
                    Mié
                  </span>
                </div>
              </div>

              <ul className="space-y-2">
                {SCHEDULE_PREVIEW.map((slot) => (
                  <li
                    key={slot.time}
                    className="grid grid-cols-[52px_1fr] items-center gap-2.5"
                  >
                    <span className="text-xs font-semibold text-rf-foreground/75 tabular-nums">
                      {slot.time}
                    </span>
                    <div
                      className={`rounded-rf-control px-3 py-2 border flex flex-wrap items-center justify-between gap-2 ${
                        slot.tone === 'teal'
                          ? 'bg-rf-surface border-rf-primary/35 border-l-[3px] border-l-rf-primary'
                          : slot.tone === 'emerald'
                          ? 'bg-rf-surface border-rf-border border-l-[3px] border-l-rf-accent'
                          : 'bg-rf-surface border-rf-border'
                      }`}
                    >
                      <span className="text-xs sm:text-[13px] font-semibold text-rf-foreground">
                        {slot.title}
                      </span>
                      <span className="text-[11px] font-medium text-rf-muted-foreground">
                        {slot.dayLabel} · {slot.professional}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Module 2 — Clientes (Secondary, 5 cols, Graphite surface for tonal contrast) */}
          <article className="lg:col-span-5 bg-rf-surface-dark text-rf-primary-foreground border border-white/10 rounded-rf-module p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-rf-accent">
                  <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Clientes</span>
                </div>
                <span className="text-[11px] font-medium text-rf-surface-subtle/75 bg-white/10 px-2.5 py-0.5 rounded-full">
                  Vista ilustrativa
                </span>
              </div>
              <h3 className="text-xl font-semibold text-rf-primary-foreground leading-snug">
                Conoce mejor a tus clientes.
              </h3>
              <p className="text-sm text-rf-surface-subtle/80 leading-relaxed">
                Mantén organizada su información para facilitar la atención.
              </p>
            </div>

            <ul className="space-y-2.5">
              {CLIENTS_PREVIEW.map((client) => (
                <li
                  key={client.name}
                  className="flex items-center justify-between gap-3 rounded-rf-card bg-white/5 border border-white/10 px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="w-8 h-8 rounded-full bg-rf-primary text-rf-primary-foreground text-xs font-semibold flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {client.initials}
                    </span>
                    <span className="text-sm font-medium text-rf-primary-foreground truncate">
                      {client.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-rf-surface-subtle/80 shrink-0">
                    {client.tag}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* Module 3 — Equipo (Secondary, 5 cols, White surface) */}
          <article className="lg:col-span-5 bg-rf-surface border border-rf-border rounded-rf-module p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-rf-primary">
                  <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Equipo</span>
                </div>
                <span className="text-[11px] font-medium text-rf-muted-foreground bg-rf-surface-subtle border border-rf-border px-2.5 py-0.5 rounded-full">
                  Vista ilustrativa
                </span>
              </div>
              <h3 className="text-xl font-semibold text-rf-foreground leading-snug">
                Organiza a tus colaboradores.
              </h3>
              <p className="text-sm text-rf-muted-foreground leading-relaxed">
                Coordina al personal que participa en la atención de tus clientes.
              </p>
            </div>

            <ul className="divide-y divide-rf-border rounded-rf-card border border-rf-border bg-rf-surface-subtle/50 px-3.5">
              {TEAM_PREVIEW.map((member) => (
                <li
                  key={member.name}
                  className="py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-7 h-7 rounded-full bg-rf-surface border border-rf-border text-[11px] font-semibold text-rf-primary flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      {member.initials}
                    </span>
                    <span className="text-sm font-medium text-rf-foreground truncate">
                      {member.name}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-rf-foreground/75 shrink-0">
                    {member.assignment}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* Module 4 — Servicios (Complementary, 7 cols, White surface with Teal accent top border) */}
          <article className="lg:col-span-7 bg-rf-surface border border-rf-border border-t-2 border-t-rf-primary rounded-rf-module p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-rf-primary">
                  <Tag className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Servicios</span>
                </div>
                <h3 className="text-xl font-semibold text-rf-foreground leading-snug">
                  Organiza tus servicios.
                </h3>
                <p className="text-sm text-rf-muted-foreground leading-relaxed max-w-md">
                  Mantén identificados los servicios que ofrece tu negocio.
                </p>
              </div>
              <span className="text-[11px] font-medium text-rf-muted-foreground bg-rf-surface-subtle border border-rf-border px-2.5 py-1 rounded-full shrink-0">
                Vista ilustrativa
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SERVICE_CATEGORIES.map((group) => (
                <div
                  key={group.category}
                  className="rounded-rf-card bg-rf-surface-subtle/60 border border-rf-border p-3.5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-rf-primary mb-2.5">
                    {group.category}
                  </p>
                  <ul className="space-y-1.5">
                    {group.items.map((service) => (
                      <li
                        key={service}
                        className="flex items-center gap-2 text-sm font-medium text-rf-foreground"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-rf-accent shrink-0"
                          aria-hidden="true"
                        />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </article>
        </div>

        <p className="mt-5 text-xs text-rf-foreground/75">
          Vistas ilustrativas con datos ficticios.
        </p>
      </div>
    </section>
  );
};

