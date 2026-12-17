import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MATRA Astrology | Personalised Astrology Guidance',
  description:
    'Explore personalised astrology guidance with MATRA Astrology. One-to-one sessions at ₹500 for one question with a 5-minute consultation via WhatsApp.',
};

export default function AstroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
