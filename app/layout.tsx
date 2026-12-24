import type { Metadata } from 'next';
import './globals.css';
import { BRAND, INTEGRATIONS } from '@/config/integrations';

export const metadata: Metadata = {
  metadataBase: new URL(`https://${INTEGRATIONS.domain}`),
  title: `Leadership and Organisational Development Consultancy | ${BRAND.name}`,
  description:
    'Gloteem Consulting provides leadership development, organisational strategy and healthcare consultancy services for growing businesses and care providers.',
  keywords: [
    'leadership development consultancy',
    'organisational development consultant',
    'healthcare consultancy services',
    'care advisory',
    'operational strategy',
    'start-up business structure support',
    'career coaching',
    'CV review',
    'interview preparation',
  ],
  openGraph: {
    title: BRAND.name,
    description: BRAND.tagline,
    type: 'website',
    url: `https://${INTEGRATIONS.domain}`,
    images: [
      {
        url: '/brand/gloteem-og.png',
        width: 1200,
        height: 630,
        alt: 'Gloteem Consulting',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="business-profile-verification" content="w1B-npB0z8WEEL1KnkoMXG5eu77PPEupwSIOAwtc6I4" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
