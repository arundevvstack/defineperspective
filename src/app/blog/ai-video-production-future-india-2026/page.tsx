import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'AI Video Production & Commercial Ads in India 2026 | DP AI Studio',
  description: "A look at AI commercial ad production in India, featuring DP AI Studio's Jeep Wrangler AI spec film workflow.",
  alternates: {
    canonical: 'https://defineperspective.in/blog/ai-video-production-future-india-2026',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'AI Video Production & Commercial Ads in India 2026 | DP AI Studio',
    description: "A look at AI commercial ad production in India, featuring DP AI Studio's Jeep Wrangler AI spec film workflow.",
    url: 'https://defineperspective.in/blog/ai-video-production-future-india-2026',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/jeep-ai-blog.jpg',
        width: 1200,
        height: 630,
        alt: 'AI Video Production & Commercial Ads in India 2026 | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
