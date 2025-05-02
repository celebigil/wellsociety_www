import { Metadata } from 'next';
import React from 'react';
import ClientLayout from './client-layout';
import './globals.css';

export const metadata: Metadata = {
  title: 'Well (Society)',
  description: 'This is wellness reimagined as a lifestyle — where performance meets culture.',
  viewport: 'width=device-width, initial-scale=1',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
