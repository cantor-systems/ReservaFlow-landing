import type { Metadata } from 'next';
import { TermsPage } from '@/components/TermsPage';

export const metadata: Metadata = {
  title: 'Términos y Condiciones - ReservaFlow',
  description: 'Términos y condiciones de uso de ReservaFlow.',
  alternates: {
    canonical: '/terminos',
  },
};

export default function TerminosRoute() {
  return <TermsPage />;
}
