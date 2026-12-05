import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'How AI Video Production Is Changing Kerala Advertising | DP AI Studio',
  description: 'Examining how brands in Kochi and across Kerala adopt AI-assisted video production for faster commercial campaign turnaround.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/how-ai-video-production-is-changing-kerala-advertising',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'How AI Video Production Is Changing Kerala Advertising | DP AI Studio',
    description: 'Examining how brands in Kochi and across Kerala adopt AI-assisted video production for faster commercial campaign turnaround.',
    url: 'https://defineperspective.in/blog/how-ai-video-production-is-changing-kerala-advertising',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/future-ai-video-production-kerala-2026.png',
        width: 1200,
        height: 630,
        alt: 'How AI Video Production Is Changing Kerala Advertising | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
