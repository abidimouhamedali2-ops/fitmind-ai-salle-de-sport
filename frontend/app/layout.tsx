import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FitMind AI - Votre coach personnel intelligent',
  description: 'Plateforme de fitness propulsée par l\'IA avec programmes personnalisés, conseils nutritionnels et suivi de performance',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="antialiased bg-black text-white">{children}</body>
    </html>
  );
}

