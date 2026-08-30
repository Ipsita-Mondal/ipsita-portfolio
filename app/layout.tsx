import React from "react"
import type { Metadata } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LenisProvider } from '@/components/lenis-provider'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-instrument'
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif'
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
});

export const metadata: Metadata = {
  title: {
    default: 'Ipsita Mondal | Full-Stack Developer & AI Engineer',
    template: '%s | Ipsita Mondal'
  },
  description: 'Portfolio of Ipsita Mondal — a full-stack developer and AI engineer specializing in scalable web applications, modern UIs, AI-powered products, and exceptional digital experiences.',
  keywords: [
    'Ipsita Mondal',
    'Full-Stack Developer',
    'AI Engineer',
    'Web Designer',
    'Next.js',
    'React',
    'TypeScript',
    'GoLang',
    'Portfolio',
    'Software Engineer',
    'AI Agents',
    'AI Automation',
  ],
  authors: [{ name: 'Ipsita Mondal' }],
  creator: 'Ipsita Mondal',
  publisher: 'Ipsita Mondal',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://ipsitamondal.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ipsitamondal.dev',
    title: 'Ipsita Mondal | Full-Stack Developer & AI Engineer',
    description: 'Portfolio of Ipsita Mondal — a full-stack developer and AI engineer building scalable web applications, AI-powered products, and exceptional digital experiences.',
    siteName: 'Ipsita Mondal',
    images: [
      {
        url: '/ipsita.jpg',
        width: 800,
        height: 800,
        alt: 'Ipsita Mondal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ipsita Mondal | Full-Stack Developer & AI Engineer',
    description: 'Portfolio of Ipsita Mondal — a full-stack developer and AI engineer building scalable web applications, AI-powered products, and exceptional digital experiences.',
    images: ['/ipsita.jpg'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LenisProvider>
            {children}
          </LenisProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
