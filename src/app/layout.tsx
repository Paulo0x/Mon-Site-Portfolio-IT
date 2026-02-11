import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://yoursite.vercel.app'),
  title: {
    default: 'Paulo | Administrateur Infrastructure Sécurisée',
    template: '%s | Paulo',
  },
  description:
    'Blog technique sur l\'IT Support, Administration Système, Réseaux et Cybersécurité. Tutoriels et retours d\'expérience par Paulo, étudiant en formation Administrateur d\'Infrastructure Sécurisée chez O\'clock.',
  keywords: [
    'IT Support',
    'Sysadmin',
    'Cybersécurité',
    'Réseaux',
    'PowerShell',
    'O\'clock',
    'Administration Système',
    'Helpdesk',
    'Infrastructure',
  ],
  authors: [{ name: 'Paulo' }],
  creator: 'Paulo',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://yoursite.vercel.app',
    siteName: 'Paulo - Portfolio IT',
    title: 'Paulo | Administrateur Infrastructure Sécurisée',
    description: 'Blog technique IT et portfolio professionnel',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Paulo - Administrateur Infrastructure Sécurisée',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paulo | IT Support & Cybersécurité',
    description: 'Blog technique et portfolio',
    images: ['/og-image.jpg'],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
