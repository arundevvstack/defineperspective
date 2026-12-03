import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Pillar Guide to AI Video Production in Kerala | DP AI Studio',
  description: 'Comprehensive guide to AI-powered commercial filmmaking, brand films, and visual production services in Kochi and Trivandrum, Kerala.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/best-ai-video-production-kerala',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Pillar Guide to AI Video Production in Kerala | DP AI Studio',
    description: 'Comprehensive guide to AI-powered commercial filmmaking, brand films, and visual production services in Kochi and Trivandrum, Kerala.',
    url: 'https://defineperspective.in/blog/best-ai-video-production-kerala',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/ai-kerala-hero-v2.png',
        width: 1200,
        height: 630,
        alt: 'Pillar Guide to AI Video Production in Kerala | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
