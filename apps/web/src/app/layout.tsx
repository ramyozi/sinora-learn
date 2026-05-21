import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ServiceWorkerRegistrar } from '@/components/ServiceWorkerRegistrar';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { TTSProvider, TTSErrorBanner } from '@/components/tts';

export const metadata: Metadata = {
  title: 'Sinora Learn : Chinois pour voyageurs',
  description:
    "Compagnon d'apprentissage du chinois pensé pour le voyage en Chine. Mobile-first, offline-friendly, immersif.",
  applicationName: 'Sinora Learn',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Sinora Learn',
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#e8462a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <TTSProvider>
            {children}
            <TTSErrorBanner />
          </TTSProvider>
          <ServiceWorkerRegistrar />
        </ThemeProvider>
      </body>
    </html>
  );
}
