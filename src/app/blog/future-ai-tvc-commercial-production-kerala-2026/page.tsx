import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Future of AI TVC Commercial Production in Kerala 2026 | DP AI Studio',
  description: 'How AI TV commercial production in Kerala combines cinematography, visual direction, and generative pipelines for broadcast and digital ads.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/future-ai-tvc-commercial-production-kerala-2026',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Future of AI TVC Commercial Production in Kerala 2026 | DP AI Studio',
    description: 'How AI TV commercial production in Kerala combines cinematography, visual direction, and generative pipelines for broadcast and digital ads.',
    url: 'https://defineperspective.in/blog/future-ai-tvc-commercial-production-kerala-2026',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/ai-tvc-kerala-houseboat.png',
        width: 1200,
        height: 630,
        alt: 'Future of AI TVC Commercial Production in Kerala 2026 | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
