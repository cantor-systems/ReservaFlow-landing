import type { Metadata } from 'next';
import { PrivacyPage } from '@/components/PrivacyPage';

export const metadata: Metadata = {
  title: 'Aviso de Privacidad - ReservaFlow',
  description: 'Aviso de privacidad y protección de datos de ReservaFlow.',
};

export default function PrivacidadRoute() {
  return <PrivacyPage />;
}
