import './globals.css';
import type { Metadata } from 'next';
import { Montserrat, Cormorant_Garamond } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600'],
  variable: '--font-montserrat',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-cormorant',
});

export const metadata: Metadata = {
  title: 'Cukiernia',
  description: 'Projekty autorskich wypieków',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body className={`${montserrat.variable} ${cormorant.variable} min-h-screen bg-white text-foreground font-sans`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
