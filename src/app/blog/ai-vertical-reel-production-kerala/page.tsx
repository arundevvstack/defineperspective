import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'AI Vertical Reel Production in Kerala for Brands | DP AI Studio',
  description: 'How brands in Kerala produce 9:16 vertical reels and short-form social video campaigns using AI-assisted workflows.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/ai-vertical-reel-production-kerala',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'AI Vertical Reel Production in Kerala for Brands | DP AI Studio',
    description: 'How brands in Kerala produce 9:16 vertical reels and short-form social video campaigns using AI-assisted workflows.',
    url: 'https://defineperspective.in/blog/ai-vertical-reel-production-kerala',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/short-form-hero.png',
        width: 1200,
        height: 630,
        alt: 'AI Vertical Reel Production in Kerala for Brands | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
