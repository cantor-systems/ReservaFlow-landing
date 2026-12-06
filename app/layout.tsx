import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { DemoModalProvider } from '@/components/DemoModalContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { GoogleAnalytics } from '@next/third-parties/google';
import Script from 'next/script';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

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
  return (
    <html lang="es" className={`${inter.variable}`}>
      <body className="min-h-screen bg-rf-background text-rf-foreground flex flex-col font-rf-sans">
        <DemoModalProvider>
          <Header />
          <main className="grow">{children}</main>
          <Footer />
        </DemoModalProvider>
      </body>
      <GoogleAnalytics gaId="G-V657L0JXGQ" />
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "y3f8jgx9li");
        `}
      </Script>
    </html>
  );
}
