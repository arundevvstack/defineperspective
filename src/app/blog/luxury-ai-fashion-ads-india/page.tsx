import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Luxury AI Fashion Ads & Brand Films in India | DP AI Studio',
  description: 'How luxury and fashion labels in India use AI-assisted visual direction and editorial storytelling for commercial campaigns.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/luxury-ai-fashion-ads-india',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Luxury AI Fashion Ads & Brand Films in India | DP AI Studio',
    description: 'How luxury and fashion labels in India use AI-assisted visual direction and editorial storytelling for commercial campaigns.',
    url: 'https://defineperspective.in/blog/luxury-ai-fashion-ads-india',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/luxury-ai-commercial-production.webp',
        width: 1200,
        height: 630,
        alt: 'Luxury AI Fashion Ads & Brand Films in India | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
