import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'AI Video Production in Kerala: Commercial Workflows | DP AI Studio',
  description: 'How Kerala businesses use AI video production for commercials, brand films, and digital campaigns across Kochi and Trivandrum.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/ai-video-production-kerala',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'AI Video Production in Kerala: Commercial Workflows | DP AI Studio',
    description: 'How Kerala businesses use AI video production for commercials, brand films, and digital campaigns across Kochi and Trivandrum.',
    url: 'https://defineperspective.in/blog/ai-video-production-kerala',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/ai-kerala-hero-v2.png',
        width: 1200,
        height: 630,
        alt: 'AI Video Production in Kerala: Commercial Workflows | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
