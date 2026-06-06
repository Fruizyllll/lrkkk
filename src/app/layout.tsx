import type { Metadata } from 'next';
import '@/core/theme/globals.css';

export const metadata: Metadata = {
  title: 'Luna – A Modern Italian in the heart of Clerkenwell',
  description: 'Fine dining Italian restaurant serving elevated seasonal cuisine in beautiful architectural surroundings.',
  themeColor: '#2D3F2F',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
