import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'AI Video Production Companies in India 2026: What to Look For | DP AI Studio',
  description: 'Evaluating AI video production studios in India across creative direction, commercial quality, hybrid workflows, and production craft.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/best-ai-video-production-companies-india-2026',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'AI Video Production Companies in India 2026: What to Look For | DP AI Studio',
    description: 'Evaluating AI video production studios in India across creative direction, commercial quality, hybrid workflows, and production craft.',
    url: 'https://defineperspective.in/blog/best-ai-video-production-companies-india-2026',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/ai-video-companies-india-2026.png',
        width: 1200,
        height: 630,
        alt: 'AI Video Production Companies in India 2026: What to Look For | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
