import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  title: 'DesenvolveMente — Apoio Lúdico e Acolhedor para Crianças e Famílias',
  description:
    'Jogos educativos calmos adaptados de 3 a 12 anos por tema de hiperfoco e orientações práticas de esportes e manejo para pais de crianças neurodivergentes.',
  openGraph: {
    title: 'DesenvolveMente — Apoio Lúdico e Acolhedor',
    description:
      'Jogos educativos calmos adaptados de 3 a 12 anos por tema de hiperfoco e orientações práticas para pais e responsáveis.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${outfit.variable} ${plusJakartaSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
