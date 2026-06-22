import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RuralMap — Every Home. Mapped.',
  description:
    'A smart household registry and mapping solution for rural communities.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body">{children}</body>
    </html>
  );
}
