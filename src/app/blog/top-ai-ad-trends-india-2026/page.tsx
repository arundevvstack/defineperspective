import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Top AI Advertising Trends in India 2026 | DP AI Studio',
  description: 'Key trends shaping AI commercial production, visual storytelling, and digital ad creatives for Indian brands in 2026.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/top-ai-ad-trends-india-2026',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Top AI Advertising Trends in India 2026 | DP AI Studio',
    description: 'Key trends shaping AI commercial production, visual storytelling, and digital ad creatives for Indian brands in 2026.',
    url: 'https://defineperspective.in/blog/top-ai-ad-trends-india-2026',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/future-ai-video-production-kerala-2026.png',
        width: 1200,
        height: 630,
        alt: 'Top AI Advertising Trends in India 2026 | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
