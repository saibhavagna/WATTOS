import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { OperationsProvider } from '@/context/operations-context';
import { OperationsToaster } from '@/components/ui/toast';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'WATTOS — Energy Operations | From Energy Data to Verified Action',
  description:
    'WATTOS continuously identifies energy waste, explains what is happening, recommends the right intervention, and verifies whether the action actually worked.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased font-sans flex flex-col">
        <OperationsProvider>
          {children}
          <OperationsToaster />
        </OperationsProvider>
      </body>
    </html>
  );
}
