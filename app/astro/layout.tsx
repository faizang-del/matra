import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Matra Astrology – Astrology & Consultations | A Calmer Way of Living',
  description:
    'Online astrology consultations and personalised guidance, with service selection and online payment facilities.',
};

export default function AstroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
