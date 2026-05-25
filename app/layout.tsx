import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { StructuredData } from '@/components/portfolio/structured-data'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

const siteUrl = 'https://v0-portfolio-creation-c31fi0p27-purvravani0587s-projects.vercel.app'

export const metadata: Metadata = {
  // ── Basic ──────────────────────────────────────────────────────────────
  title: {
    default: 'Ravani Purv | Flutter Developer',
    template: '%s | Ravani Purv',
  },
  description:
    'Ravani Purv — Flutter Developer with 5+ years of experience building high-performance mobile apps for Android & iOS. Specializing in Firebase, Supabase, REST APIs, and Payment Gateways.',
  keywords: [
    'Ravani Purv',
    'Flutter Developer',
    'Mobile App Developer',
    'Android Developer',
    'iOS Developer',
    'Dart',
    'Firebase',
    'Supabase',
    'REST APIs',
    'Flutter portfolio',
    'Surat Flutter developer',
    'India Flutter developer',
  ],
  authors: [{ name: 'Ravani Purv', url: siteUrl }],
  creator: 'Ravani Purv',
  metadataBase: new URL(siteUrl),

  // ── Open Graph (Facebook, LinkedIn, WhatsApp previews) ─────────────────
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Ravani Purv | Flutter Developer',
    description:
      'Flutter Developer with 5+ years of experience building beautiful, performant mobile apps. Open to freelance & full-time opportunities.',
    siteName: 'Ravani Purv Portfolio',
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'Ravani Purv — Flutter Developer Portfolio',
      },
    ],
  },

  // ── Twitter / X Card ───────────────────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'Ravani Purv | Flutter Developer',
    description:
      'Flutter Developer with 5+ years of experience. Building beautiful mobile apps for Android & iOS.',
    images: [`${siteUrl}/og-image.png`],
  },

  // ── Canonical URL ──────────────────────────────────────────────────────
  alternates: {
    canonical: siteUrl,
  },

  // ── Robots ─────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ── Icons ──────────────────────────────────────────────────────────────
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },

  // ── Verification (Google Search Console) ──────────────────────────────
  // Google Search Console માંથી verification code મળ્યા પછી નીચે add કરો:
  // verification: {
  //   google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  // },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased bg-background text-foreground">
        <StructuredData />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
