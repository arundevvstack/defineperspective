import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Performance Video Ads for D2C Brands | DP AI Studio',
  description: 'Structuring high-retention social video ads and creative testing frameworks for direct-to-consumer brands.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/performance-video-ads-d2c',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Performance Video Ads for D2C Brands | DP AI Studio',
    description: 'Structuring high-retention social video ads and creative testing frameworks for direct-to-consumer brands.',
    url: 'https://defineperspective.in/blog/performance-video-ads-d2c',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/d2c-ads-hero.png',
        width: 1200,
        height: 630,
        alt: 'Performance Video Ads for D2C Brands | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
