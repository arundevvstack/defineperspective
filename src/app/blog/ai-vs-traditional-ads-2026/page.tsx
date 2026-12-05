import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'AI Video Production vs Traditional Ads in 2026 | DP AI Studio',
  description: 'Comparing AI-assisted commercial production timelines, creative flexibility, and workflows against traditional ad shoots in 2026.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/ai-vs-traditional-ads-2026',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'AI Video Production vs Traditional Ads in 2026 | DP AI Studio',
    description: 'Comparing AI-assisted commercial production timelines, creative flexibility, and workflows against traditional ad shoots in 2026.',
    url: 'https://defineperspective.in/blog/ai-vs-traditional-ads-2026',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/ai-vs-traditional-hero.png',
        width: 1200,
        height: 630,
        alt: 'AI Video Production vs Traditional Ads in 2026 | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
