import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { PwaProvider } from '@/components/PwaInstall'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://calculaasado.com'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'CalculaAsado – Cuánta carne comprar para un asado',
    template: '%s | CalculaAsado',
  },
  description:
    'Calculadora de asado argentina: cuántos kilos de carne, achuras y embutidos comprar según la cantidad de personas. Sin misterio, sin sobras raras.',
  applicationName: 'CalculaAsado',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default' as const,
    title: 'CalculaAsado',
  },
  icons: {
    icon: [
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: BASE_URL,
    siteName: 'CalculaAsado',
    title: 'CalculaAsado – Cuánta carne comprar para un asado',
    description:
      'Calculadora de asado argentina: cuántos kilos de carne, achuras y embutidos comprar según la cantidad de personas.',
    images: [
      {
        url: '/icon-512.png',
        width: 512,
        height: 512,
        alt: 'CalculaAsado logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'CalculaAsado – Cuánta carne comprar para un asado',
    description:
      'Calculadora de asado argentina: cuántos kilos comprar según la cantidad de personas.',
    images: ['/icon-512.png'],
  },
  alternates: {
    canonical: '/',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover' as const,
  themeColor: '#dc2626',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <PwaProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </PwaProvider>
        <Analytics />
      </body>
    </html>
  )
}
