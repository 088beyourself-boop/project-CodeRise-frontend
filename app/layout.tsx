import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import type { ReactNode } from 'react';
import 'modern-normalize/modern-normalize.css';
import './globals.css';
import { Footer } from '@/components/layout/Footer/Footer';
import { Header } from '@/components/layout/Header/Header';
import { AppProviders } from '@/components/providers/AppProviders';
import AuthProvider from '@/components/auth/AuthProvider/AuthProvider';
import 'izitoast/dist/css/iziToast.min.css';
import '@/lib/utils/toast.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['cyrillic', 'latin'],
  display: 'swap',
});

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Щоденці',
    template: '%s | Щоденці',
  },
  description: 'Платформа про корисні звички та особистий досвід.',
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="uk" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <AppProviders>
          <AuthProvider>
            <Header />
            <main className="site-main">{children}</main>
            <Footer />
          </AuthProvider>
        </AppProviders>
      </body>
    </html>
  );
}
