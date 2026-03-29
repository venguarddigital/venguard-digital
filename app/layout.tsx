import type { Metadata } from 'next'
import { Syne, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { CursorGlow } from '@/components/CursorGlow'
import { GlobalParticles } from '@/components/GlobalParticles'
import { MetaPixel } from '@/components/MetaPixel'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: 'Venguard Digital – Webdesign & Branding Agentur Wien',
    template: '%s | Venguard Digital',
  },
  description:
    'Professionelles Webdesign, Branding und Social Media für kleine Unternehmen, Startups und Selbstständige in Wien und ganz Österreich. Moderne Websites, die verkaufen.',
  keywords: [
    'Webdesign Wien',
    'Webdesign Agentur',
    'Branding Wien',
    'Social Media Agentur',
    'Next.js Agentur',
    'Website erstellen Wien',
    'Venguard Digital',
  ],
  authors: [{ name: 'Venguard Digital' }],
  creator: 'Venguard Digital',
  openGraph: {
    type: 'website',
    locale: 'de_AT',
    url: 'https://venguarddigital.com',
    title: 'Venguard Digital – Webdesign & Branding Agentur Wien',
    description:
      'Wir bauen Websites, die verkaufen. Professionelles Webdesign, Branding und Social Media für Unternehmen in Wien.',
    siteName: 'Venguard Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venguard Digital – Webdesign Agentur Wien',
    description:
      'Wir bauen Websites, die verkaufen. Modern, schnell, und auf Konversion optimiert.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="de"
      className={`${syne.variable} ${jakartaSans.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta property="og:image" content="https://venguarddigital.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta name="twitter:image" content="https://venguarddigital.com/og-image.png" />
        <link rel="canonical" href="https://venguarddigital.com" />
      </head>
      <body className="bg-bg text-white antialiased">
        <MetaPixel />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ProfessionalService',
              name: 'Venguard Digital',
              description: 'Webdesign, Branding und Social Media Agentur in Wien.',
              url: 'https://venguarddigital.com',
              logo: 'https://venguarddigital.com/favicon.svg',
              image: 'https://venguarddigital.com/og-image.png',
              telephone: '+4306608629162',
              email: 'office@venguarddigital.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Rauchfangkehrergasse 10',
                addressLocality: 'Wien',
                postalCode: '1150',
                addressCountry: 'AT',
              },
              founder: {
                '@type': 'Person',
                name: 'Berat Yigit',
              },
              areaServed: {
                '@type': 'Country',
                name: 'Austria',
              },
              serviceType: ['Webdesign', 'Branding', 'Social Media Marketing'],
              priceRange: 'ab 500€',
            }),
          }}
        />
        <GlobalParticles />
        <CursorGlow />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
