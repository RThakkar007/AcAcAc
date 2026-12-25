import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Arctic AC',
  description: 'Premium HVAC booking and service management platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
