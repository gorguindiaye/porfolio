import './globals.css'
import React from 'react'

export const metadata = {
  metadataBase: new URL('https://gorguindiaye.dev'),
  title: "Gorgui Ndiaye — Fullstack, Mobile & AI",
  description: "Portfolio de Gorgui Ndiaye — développeur Fullstack, mobile et passionné d'IA basé à Dakar.",
  openGraph: {
    title: 'Gorgui Ndiaye — Portfolio',
    description: "Développeur Fullstack, Mobile et IA — Dakar",
    url: 'https://gorguindiaye.dev',
    type: 'website',
    images: [
      {
        url: '/profile-og.png',
        width: 1200,
        height: 630,
        alt: 'Gorgui Ndiaye — Portfolio'
      }
    ]
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/profile-64.png'
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05060d'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="smooth-scroll">
      <body className="bg-deep text-gray-100 antialiased">
        {children}
      </body>
    </html>
  )
}
