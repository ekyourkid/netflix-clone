import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';
import Footer from '@/shared/ui/layouts/footer';
import Header from '@/shared/ui/layouts/header';
import { WatchlistProvider } from '@/shared/context/WatchlistContext';

const roboto = Roboto({
  variable: '--font-roboto',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Netflix Clone',
  description: 'For educational purpose only',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 
  return (
    <html lang="en">
      <body className={`${roboto.variable} antialiased`}>
        <Header />
        <WatchlistProvider>{children}</WatchlistProvider>
        <Footer />
      </body>
    </html>
  );
}
