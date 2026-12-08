import type { Metadata } from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'FoodWise - Rescue Food. Feed the World.',
  description:
    'FoodWise connects surplus food from restaurants and farms to communities and shelters locally and globally.',
  openGraph: {
    title: 'FoodWise - Rescue Food. Feed the World.',
    description:
      'FoodWise connects surplus food from restaurants and farms to communities and shelters locally and globally.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FoodWise - Rescue Food. Feed the World.',
    description:
      'FoodWise connects surplus food from restaurants and farms to communities and shelters locally and globally.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
