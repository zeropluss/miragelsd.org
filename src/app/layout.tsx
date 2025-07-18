import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://miragelsd.org'),
  title: {
    default: 'Mirage LSD - Official Downloads & Research Portal',
    template: '%s | Mirage LSD'
  },
  description: 'Download Mirage LSD with SHA256 verification. Access research papers, guides, and join our community. Updated daily with latest releases.',
  keywords: ['Mirage LSD', 'Live Stream Diffusion', 'AI video generation', 'real-time video', 'Decart AI', 'zero latency'],
  authors: [{ name: 'Decart AI' }],
  creator: 'Decart AI',
  publisher: 'Mirage LSD Community',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://miragelsd.org',
    siteName: 'Mirage LSD',
    title: 'Mirage LSD - Official Downloads & Research Portal',
    description: 'Download Mirage LSD with SHA256 verification. Access research papers, guides, and join our community.',
    images: [{
      url: '/og-default.png',
      width: 1200,
      height: 630,
      alt: 'Mirage LSD - Zero-Latency Real-Time Video Generation'
    }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mirage LSD - Official Downloads & Research Portal',
    description: 'Download Mirage LSD with SHA256 verification. Access research papers, guides, and join our community.',
    creator: '@DecartAI',
    images: ['/og-default.png']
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
  verification: {
    google: 'google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Favicon and App Icons */}
        <link rel="apple-touch-icon" sizes="57x57" href="/logo/apple-icon-57x57.png" />
        <link rel="apple-touch-icon" sizes="60x60" href="/logo/apple-icon-60x60.png" />
        <link rel="apple-touch-icon" sizes="72x72" href="/logo/apple-icon-72x72.png" />
        <link rel="apple-touch-icon" sizes="76x76" href="/logo/apple-icon-76x76.png" />
        <link rel="apple-touch-icon" sizes="114x114" href="/logo/apple-icon-114x114.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/logo/apple-icon-120x120.png" />
        <link rel="apple-touch-icon" sizes="144x144" href="/logo/apple-icon-144x144.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/logo/apple-icon-152x152.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo/apple-icon-180x180.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/logo/android-icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/logo/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo/favicon-16x16.png" />
        <link rel="manifest" href="/logo/manifest.json" />
        <meta name="msapplication-TileColor" content="#10b981" />
        <meta name="msapplication-TileImage" content="/logo/ms-icon-144x144.png" />
        <meta name="theme-color" content="#10b981" />
        
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-L1VB033B2D"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-L1VB033B2D');
            `,
          }}
        />
        {/* Plausible Analytics */}
        <script defer data-domain="miragelsd.org" src="https://click.pageview.click/js/script.js"></script>
      </head>
      <body className={inter.className}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark')
              } else {
                document.documentElement.classList.remove('dark')
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}