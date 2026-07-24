export type BusinessType =
  | 'barberia'
  | 'salon_belleza'
  | 'estetica'
  | 'masajes'
  | 'unas_spa'
  | 'otro';

export type StaffCount = '1-2' | '3-5' | '6-10' | '11+';

export interface DemoFormData {
  nombre: string;
  nombreNegocio: string;
  tipoNegocio: string;
  numeroColaboradores: string;
  telefonoWhatsApp: string;
  correo: string;
  mensajeOpcional?: string;
}

export interface DemoFormErrors {
  nombre?: string;
  nombreNegocio?: string;
  tipoNegocio?: string;
  numeroColaboradores?: string;
  telefonoWhatsApp?: string;
  correo?: string;
  general?: string;
}

export type ActivePage = 'home' | 'demo' | 'privacidad' | 'terminos';
