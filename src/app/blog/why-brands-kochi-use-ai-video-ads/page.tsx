import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Why Brands in Kochi Use AI Video Ads | DP AI Studio',
  description: 'Why businesses in Kochi and Ernakulam adopt AI-assisted video ads for digital marketing and commercial storytelling.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/why-brands-kochi-use-ai-video-ads',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Why Brands in Kochi Use AI Video Ads | DP AI Studio',
    description: 'Why businesses in Kochi and Ernakulam adopt AI-assisted video ads for digital marketing and commercial storytelling.',
    url: 'https://defineperspective.in/blog/why-brands-kochi-use-ai-video-ads',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/kochi-ai-studio-office.png',
        width: 1200,
        height: 630,
        alt: 'Why Brands in Kochi Use AI Video Ads | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
