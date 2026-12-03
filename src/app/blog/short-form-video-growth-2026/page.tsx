import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Short-Form Video Growth Strategy in 2026 | DP AI Studio',
  description: 'How brands scale 9:16 vertical storytelling and short-form video ads for retention and performance in 2026.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/short-form-video-growth-2026',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Short-Form Video Growth Strategy in 2026 | DP AI Studio',
    description: 'How brands scale 9:16 vertical storytelling and short-form video ads for retention and performance in 2026.',
    url: 'https://defineperspective.in/blog/short-form-video-growth-2026',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/short-form-hero.png',
        width: 1200,
        height: 630,
        alt: 'Short-Form Video Growth Strategy in 2026 | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
