import type { Metadata } from 'next';
import { DemoPage } from '@/components/DemoPage';

export const metadata: Metadata = {
  title: 'Solicitar Demostración - ReservaFlow',
  description: 'Solicita una demostración gratuita de ReservaFlow para tu negocio.',
  alternates: {
    canonical: '/demo',
  },
};

export default function DemoRoute() {
  return <DemoPage />;
}
