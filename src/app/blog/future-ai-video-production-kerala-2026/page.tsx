import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Future of AI Video Production in Kerala 2026 | DP AI Studio',
  description: 'How AI filmmaking and virtual production are shaping commercial storytelling and brand films across Kerala in 2026.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/future-ai-video-production-kerala-2026',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Future of AI Video Production in Kerala 2026 | DP AI Studio',
    description: 'How AI filmmaking and virtual production are shaping commercial storytelling and brand films across Kerala in 2026.',
    url: 'https://defineperspective.in/blog/future-ai-video-production-kerala-2026',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/future-ai-video-production-kerala-2026.png',
        width: 1200,
        height: 630,
        alt: 'Future of AI Video Production in Kerala 2026 | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
