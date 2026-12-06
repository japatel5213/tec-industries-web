import type { Metadata } from 'next';
import { Barlow_Condensed, Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import PublicShell from '@/components/PublicShell';
import DeferredEngagementIntegrations from '@/components/DeferredEngagementIntegrations';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.tecindustries.in'),
  title: { default: 'TEC INDUSTRIES — PPR Pipes, HDPE Fittings, Vapi Gujarat', template: '%s — TEC INDUSTRIES' },
  description: 'TEC INDUSTRIES manufactures PPR Pipe & Fittings, HDPE Pipe & Fittings, Electrofusion Fittings, Industrial Valves and Pipe Support Systems in Vapi, Gujarat, India.',
  keywords: ['PPR pipe', 'HDPE fittings', 'electrofusion fittings', 'industrial valves', 'pipe support system', 'PPR fusion machine', 'Vapi', 'Gujarat', 'India', 'industrial manufacturer'],
  openGraph: { type: 'website', locale: 'en_IN', url: 'https://www.tecindustries.in', siteName: 'TEC INDUSTRIES', images: [{ url: '/assets/tec-logo.png', width: 1200, height: 630 }] },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TEC INDUSTRIES',
  url: 'https://www.tecindustries.in',
  logo: 'https://www.tecindustries.in/assets/tec-logo.png',
  address: { '@type': 'PostalAddress', streetAddress: 'Plot No. 700/1, 40 Shade Area, GIDC', addressLocality: 'Vapi', addressRegion: 'Gujarat', postalCode: '396195', addressCountry: 'IN' },
  contactPoint: { '@type': 'ContactPoint', telephone: '+91-94260-31064', contactType: 'sales', availableLanguage: ['English', 'Hindi', 'Gujarati'] },
  sameAs: ['https://wa.me/919426031064'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlowCondensed.variable} ${manrope.variable} ${ibmPlexMono.variable} bg-background`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body>
        <PublicShell>{children}</PublicShell>
        <DeferredEngagementIntegrations />
      </body>
    </html>
  );
}
