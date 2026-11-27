import type { Metadata } from 'next';
import './globals.css';
import './reference-layout.css';

export const metadata: Metadata = {
  title: 'APIN Public Health Initiatives — Advancing health. Transforming lives.',
  description: 'Strengthening healthcare delivery, accelerating disease control and building resilient health systems in Nigeria.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
