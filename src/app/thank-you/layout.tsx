import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enquiry confirmation',
  robots: { index: false, follow: true },
  alternates: { canonical: '/thank-you' },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
