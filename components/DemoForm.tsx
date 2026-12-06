"use client";

import React, { useState, useRef } from 'react';
import { DemoFormData, DemoFormErrors } from '@/types';
import { Send, CheckCircle2, AlertCircle, Loader2, Building2, User, Phone, Mail, Users, MessageSquare, Store } from 'lucide-react';
import { DemoCTASource, trackDemoFormSubmitSuccess } from '@/lib/analytics';

interface DemoFormProps {
  onSuccessCallback?: () => void;
  isCompact?: boolean;
  source?: DemoCTASource;
}

export const DemoForm: React.FC<DemoFormProps> = ({
  onSuccessCallback,
  isCompact = false,
  source = 'demo_page',
}) => {
  const formLoadTime = useRef<number>(Date.now());

  const [formData, setFormData] = useState<DemoFormData>({
    nombre: '',
    nombreNegocio: '',
    tipoNegocio: '',
    numeroColaboradores: '',
    telefonoWhatsApp: '',
    correo: '',
    mensajeOpcional: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: DemoFormErrors = {};

    const trimmedNombre = formData.nombre.trim();
    if (!trimmedNombre) {
      newErrors.nombre = 'Ingresa tu nombre completo.';
    } else if (trimmedNombre.length > 100) {
      newErrors.nombre = 'El nombre no puede exceder 100 caracteres.';
    }

    const trimmedNegocio = formData.nombreNegocio.trim();
    if (!trimmedNegocio) {
      newErrors.nombreNegocio = 'Ingresa el nombre de tu negocio.';
    } else if (trimmedNegocio.length > 120) {
      newErrors.nombreNegocio = 'El nombre del negocio no puede exceder 120 caracteres.';
    }

    if (!formData.tipoNegocio) {
      newErrors.tipoNegocio = 'Selecciona el tipo de negocio.';
    }

    if (!formData.numeroColaboradores) {
      newErrors.numeroColaboradores = 'Selecciona la cantidad de colaboradores.';
    }

    const trimmedPhone = formData.telefonoWhatsApp.trim();
    if (!trimmedPhone) {
      newErrors.telefonoWhatsApp = 'Ingresa un número de WhatsApp o teléfono.';
    } else if (trimmedPhone.length < 7) {
      newErrors.telefonoWhatsApp = 'Ingresa un número válido (mínimo 7 dígitos).';
    } else if (trimmedPhone.length > 30) {
      newErrors.telefonoWhatsApp = 'El número no puede exceder 30 caracteres.';
    }

    const trimmedEmail = formData.correo.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail) {
      newErrors.correo = 'Ingresa tu correo electrónico.';
    } else if (trimmedEmail.length > 254) {
      newErrors.correo = 'El correo electrónico no puede exceder 254 caracteres.';
    } else if (!emailRegex.test(trimmedEmail)) {
      newErrors.correo = 'Ingresa un correo electrónico válido (ej. correo@ejemplo.com).';
    }

    if (formData.mensajeOpcional && formData.mensajeOpcional.length > 1000) {
      newErrors.general = 'El mensaje no puede exceder 1000 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSuccessMessage(null);

    // Anti-spam Honeypot check
    if (honeypot) {
      // Return silent fake success to confuse spam bots
      setSuccessMessage('Recibimos tu solicitud. Nos pondremos en contacto contigo.');
      return;
    }

    // Minimum fill time check (2 seconds)
    const timeElapsed = Date.now() - formLoadTime.current;
    if (timeElapsed < 2000) {
      setErrors({
        general: 'Por favor, tómate un segundo para revisar los datos antes de enviar.',
      });
      return;
    }

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const payload = {
      nombre: formData.nombre.trim(),
      nombreNegocio: formData.nombreNegocio.trim(),
      tipoNegocio: formData.tipoNegocio,
      numeroColaboradores: formData.numeroColaboradores,
      telefonoWhatsApp: formData.telefonoWhatsApp.trim(),
      correo: formData.correo.trim(),
      mensajeOpcional: formData.mensajeOpcional ? formData.mensajeOpcional.trim() : '',
      website: honeypot, // Honeypot
      formTime: formLoadTime.current,
    };

    try {
      const response = await fetch('/api/demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Fire conversion event BEFORE resetting form state.
        // source, tipoNegocio, and numeroColaboradores are predefined values — not free text.
        trackDemoFormSubmitSuccess(source, formData.tipoNegocio, formData.numeroColaboradores);

        setSuccessMessage(data.message);
        setFormData({
          nombre: '',
          nombreNegocio: '',
          tipoNegocio: '',
          numeroColaboradores: '',
          telefonoWhatsApp: '',
          correo: '',
          mensajeOpcional: '',
        });
        setErrors({});
        if (onSuccessCallback) {
          onSuccessCallback();
        }
      } else {
        setErrors({
          general: data.error || 'Ocurrió un inconveniente al procesar tu solicitud. Inténtalo de nuevo.',
        });
      }
    } catch (err) {
      setErrors({
        general: 'No se pudo conectar con el servidor. Verifica tu conexión e intenta de nuevo.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof DemoFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined, general: undefined }));
    }
  };

  return (
    <div
      data-clarity-mask="true"
      className={`bg-rf-surface rounded-rf-card ${
        isCompact ? 'p-4 sm:p-5' : 'p-5 sm:p-7'
      } border border-rf-border font-rf-sans text-rf-foreground`}
    >
      {successMessage ? (
        <div className="text-center py-8 px-4 space-y-4">
          <div className="w-14 h-14 rounded-rf-card bg-emerald-50 border border-emerald-200 text-emerald-700 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <h3 className="text-xl font-bold text-rf-foreground">
            ¡Solicitud recibida!
          </h3>
          <p className="text-sm text-rf-foreground leading-relaxed max-w-md mx-auto bg-emerald-50 border border-emerald-200 p-4 rounded-rf-control font-medium">
            {successMessage}
          </p>
          <button
            type="button"
            onClick={() => {
              setSuccessMessage(null);
              formLoadTime.current = Date.now();
            }}
            className="inline-flex items-center justify-center min-h-rf-touch px-3 text-sm font-semibold text-rf-primary hover:underline underline-offset-4 cursor-pointer rounded-rf-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
          >
            Enviar otra solicitud
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Honeypot field - invisible to real users */}
          <div className="opacity-0 absolute -z-50 pointer-events-none h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor="website">No llenar este campo</label>
            <input
              type="text"
              id="website"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* General Error Banner */}
          {errors.general && (
            <div
              role="alert"
              className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-rf-control text-xs font-medium flex items-center gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" aria-hidden="true" />
              <span>{errors.general}</span>
            </div>
          )}

          {/* Nombre completo */}
          <div>
            <label htmlFor="nombre" className="block text-xs font-semibold text-rf-foreground mb-1.5">
              Nombre completo <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-rf-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                maxLength={100}
                autoComplete="name"
                placeholder="Ej. Roberto Sánchez"
                aria-invalid={!!errors.nombre}
                aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                className={`w-full min-h-rf-touch bg-rf-surface border ${
                  errors.nombre ? 'border-rose-400 bg-rose-50/30' : 'border-rf-border'
                } rounded-rf-control pl-10 pr-3.5 py-2.5 text-sm text-rf-foreground placeholder:text-rf-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 transition-colors`}
              />
            </div>
            {errors.nombre && (
              <p id="nombre-error" className="text-xs text-rose-700 font-medium mt-1">
                {errors.nombre}
              </p>
            )}
          </div>

          {/* Nombre del negocio */}
          <div>
            <label htmlFor="nombreNegocio" className="block text-xs font-semibold text-rf-foreground mb-1.5">
              Nombre del negocio <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <Building2
                className="w-4 h-4 text-rf-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                id="nombreNegocio"
                name="nombreNegocio"
                value={formData.nombreNegocio}
                onChange={handleChange}
                maxLength={120}
                autoComplete="organization"
                placeholder="Ej. Estudio Central"
                aria-invalid={!!errors.nombreNegocio}
                aria-describedby={errors.nombreNegocio ? 'nombreNegocio-error' : undefined}
                className={`w-full min-h-rf-touch bg-rf-surface border ${
                  errors.nombreNegocio ? 'border-rose-400 bg-rose-50/30' : 'border-rf-border'
                } rounded-rf-control pl-10 pr-3.5 py-2.5 text-sm text-rf-foreground placeholder:text-rf-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 transition-colors`}
              />
            </div>
            {errors.nombreNegocio && (
              <p id="nombreNegocio-error" className="text-xs text-rose-700 font-medium mt-1">
                {errors.nombreNegocio}
              </p>
            )}
          </div>

          {/* Tipo de negocio y Número de colaboradores */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Tipo de negocio */}
            <div>
              <label htmlFor="tipoNegocio" className="block text-xs font-semibold text-rf-foreground mb-1.5">
                Tipo de negocio <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Store
                  className="w-4 h-4 text-rf-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="tipoNegocio"
                  name="tipoNegocio"
                  value={formData.tipoNegocio}
                  onChange={handleChange}
                  aria-invalid={!!errors.tipoNegocio}
                  aria-describedby={errors.tipoNegocio ? 'tipoNegocio-error' : undefined}
                  className={`w-full min-h-rf-touch bg-rf-surface border ${
                    errors.tipoNegocio ? 'border-rose-400 bg-rose-50/30' : 'border-rf-border'
                  } rounded-rf-control pl-10 pr-3 py-2.5 text-sm text-rf-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 transition-colors cursor-pointer`}
                >
                  <option value="">Selecciona opción</option>
                  <option value="Barbería">Barbería</option>
                  <option value="Salón de belleza">Salón de belleza</option>
                  <option value="Centro de estética">Centro de estética</option>
                  <option value="Consultorio dental">Consultorio dental</option>
                  <option value="Clínica de fisioterapia">Clínica de fisioterapia</option>
                  <option value="Centro de masajes">Centro de masajes</option>
                  <option value="Estudio de Uñas / Spa">Estudio de Uñas / Spa</option>
                  <option value="Otro negocio de servicios">Otro negocio por citas</option>
                </select>
              </div>
              {errors.tipoNegocio && (
                <p id="tipoNegocio-error" className="text-xs text-rose-700 font-medium mt-1">
                  {errors.tipoNegocio}
                </p>
              )}
            </div>

            {/* Número de colaboradores */}
            <div>
              <label htmlFor="numeroColaboradores" className="block text-xs font-semibold text-rf-foreground mb-1.5">
                Colaboradores <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Users
                  className="w-4 h-4 text-rf-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  id="numeroColaboradores"
                  name="numeroColaboradores"
                  value={formData.numeroColaboradores}
                  onChange={handleChange}
                  aria-invalid={!!errors.numeroColaboradores}
                  aria-describedby={errors.numeroColaboradores ? 'numeroColaboradores-error' : undefined}
                  className={`w-full min-h-rf-touch bg-rf-surface border ${
                    errors.numeroColaboradores ? 'border-rose-400 bg-rose-50/30' : 'border-rf-border'
                  } rounded-rf-control pl-10 pr-3 py-2.5 text-sm text-rf-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 transition-colors cursor-pointer`}
                >
                  <option value="">Selecciona equipo</option>
                  <option value="1 - 2 colaboradores">1 - 2 colaboradores</option>
                  <option value="3 - 5 colaboradores">3 - 5 colaboradores</option>
                  <option value="6 - 10 colaboradores">6 - 10 colaboradores</option>
                  <option value="11+ colaboradores">11+ colaboradores</option>
                </select>
              </div>
              {errors.numeroColaboradores && (
                <p id="numeroColaboradores-error" className="text-xs text-rose-700 font-medium mt-1">
                  {errors.numeroColaboradores}
                </p>
              )}
            </div>
          </div>

          {/* WhatsApp o teléfono */}
          <div>
            <label htmlFor="telefonoWhatsApp" className="block text-xs font-semibold text-rf-foreground mb-1.5">
              WhatsApp o teléfono <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <Phone
                className="w-4 h-4 text-rf-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="tel"
                id="telefonoWhatsApp"
                name="telefonoWhatsApp"
                value={formData.telefonoWhatsApp}
                onChange={handleChange}
                maxLength={30}
                autoComplete="tel"
                placeholder="Ej. +52 55 1234 5678"
                aria-invalid={!!errors.telefonoWhatsApp}
                aria-describedby={errors.telefonoWhatsApp ? 'telefonoWhatsApp-error' : undefined}
                className={`w-full min-h-rf-touch bg-rf-surface border ${
                  errors.telefonoWhatsApp ? 'border-rose-400 bg-rose-50/30' : 'border-rf-border'
                } rounded-rf-control pl-10 pr-3.5 py-2.5 text-sm text-rf-foreground placeholder:text-rf-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 transition-colors`}
              />
            </div>
            {errors.telefonoWhatsApp && (
              <p id="telefonoWhatsApp-error" className="text-xs text-rose-700 font-medium mt-1">
                {errors.telefonoWhatsApp}
              </p>
            )}
          </div>

          {/* Correo electrónico */}
          <div>
            <label htmlFor="correo" className="block text-xs font-semibold text-rf-foreground mb-1.5">
              Correo electrónico <span className="text-rose-600">*</span>
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-rf-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                maxLength={254}
                autoComplete="email"
                placeholder="contacto@tunegocio.com"
                aria-invalid={!!errors.correo}
                aria-describedby={errors.correo ? 'correo-error' : undefined}
                className={`w-full min-h-rf-touch bg-rf-surface border ${
                  errors.correo ? 'border-rose-400 bg-rose-50/30' : 'border-rf-border'
                } rounded-rf-control pl-10 pr-3.5 py-2.5 text-sm text-rf-foreground placeholder:text-rf-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 transition-colors`}
              />
            </div>
            {errors.correo && (
              <p id="correo-error" className="text-xs text-rose-700 font-medium mt-1">
                {errors.correo}
              </p>
            )}
          </div>

          {/* Mensaje opcional */}
          <div>
            <label htmlFor="mensajeOpcional" className="block text-xs font-semibold text-rf-foreground mb-1.5">
              Mensaje opcional <span className="text-xs text-rf-muted-foreground font-normal">(Opcional)</span>
            </label>
            <div className="relative">
              <MessageSquare
                className="w-4 h-4 text-rf-muted-foreground absolute left-3.5 top-3 pointer-events-none"
                aria-hidden="true"
              />
              <textarea
                id="mensajeOpcional"
                name="mensajeOpcional"
                rows={3}
                value={formData.mensajeOpcional}
                onChange={handleChange}
                maxLength={1000}
                placeholder="¿Tienes alguna pregunta específica sobre tu operación actual?"
                className="w-full bg-rf-surface border border-rf-border rounded-rf-control pl-10 pr-3.5 py-2.5 text-sm text-rf-foreground placeholder:text-rf-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-1 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-rf-touch bg-rf-primary hover:opacity-90 active:opacity-95 text-rf-primary-foreground font-semibold text-sm py-3 px-5 rounded-rf-control transition-opacity duration-150 flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rf-focus focus-visible:ring-offset-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                  <span>Enviando solicitud...</span>
                </>
              ) : (
                <>
                  <span>Solicitar demostración</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-rf-muted-foreground text-center pt-1 leading-relaxed">
            Respetamos tu privacidad. Tus datos se utilizan únicamente para coordinar la demostración.
          </p>
        </form>
      )}
    </div>
  );
};

