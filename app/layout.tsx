import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MakerMind — The mind behind your makes',
  description: 'Scan your space with AI, design 3D-printable objects that fit perfectly. Optimized for Bambu Lab printers with native 3MF export.',
  keywords: ['3D printing', 'Bambu Lab', 'AI design', 'CAD', '3MF', 'STL', 'parametric design'],
  authors: [{ name: 'MakerMind' }],
  openGraph: {
    title: 'MakerMind',
    description: 'Scan your space. Design what fits. Print it.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MakerMind',
    description: 'Scan your space. Design what fits. Print it.',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
