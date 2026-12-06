import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DemoModalProvider } from '@/components/DemoModalContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AnalyticsConsent } from '@/components/AnalyticsConsent';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const GA_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/;
const CLARITY_ID_PATTERN = /^[a-z0-9]{6,20}$/i;

function getValidatedGaId(): string | undefined {
  const value = process.env.NEXT_PUBLIC_GA_ID?.trim();
  return value && GA_ID_PATTERN.test(value) ? value : undefined;
}

function getValidatedClarityId(): string | undefined {
  const value = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
  return value && CLARITY_ID_PATTERN.test(value) ? value : undefined;
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.reservaflow.app'),
  title: 'ReservaFlow - Software de Gestión para Negocios por Citas',
  description:
    'ReservaFlow es una plataforma de gestión de citas, clientes, colaboradores y servicios para barberías, estéticas, consultorios dentales, clínicas de fisioterapia y otros negocios por citas.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://www.reservaflow.app',
    siteName: 'ReservaFlow',
    title: 'ReservaFlow - Software de Gestión para Negocios por Citas',
    description:
      'ReservaFlow es una plataforma de gestión de citas, clientes, colaboradores y servicios para barberías, estéticas, consultorios dentales, clínicas de fisioterapia y otros negocios por citas.',
    images: [
      {
        url: '/images/brand/reservaflow-open-graph.png',
        width: 1200,
        height: 630,
        alt: 'ReservaFlow — Tus citas, clientes y personal bajo control',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ReservaFlow - Software de Gestión para Negocios por Citas',
    description:
      'ReservaFlow es una plataforma de gestión de citas, clientes, colaboradores y servicios para barberías, estéticas, consultorios dentales, clínicas de fisioterapia y otros negocios por citas.',
    images: ['/images/brand/reservaflow-open-graph.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = getValidatedGaId();
  const clarityId = getValidatedClarityId();

  return (
    <html lang="es" className={`${inter.variable}`}>
      <body className="min-h-screen bg-rf-background text-rf-foreground flex flex-col font-rf-sans">
        <DemoModalProvider>
          <Header />
          <main className="grow">{children}</main>
          <Footer />
        </DemoModalProvider>
        <AnalyticsConsent gaId={gaId} clarityId={clarityId} />
      </body>
    </html>
  );
}
