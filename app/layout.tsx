import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ToDo Uygulaması',
  description: 'Modern ve işlevsel yapılacaklar listesi uygulaması',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}

