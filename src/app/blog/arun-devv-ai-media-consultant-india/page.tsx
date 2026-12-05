import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'Arun Devv: Filmmaker & AI Production Consultant India | DP AI Studio',
  description: 'Profile of filmmaker and creative director Arun Devv on combining 20 years of media production with AI-assisted filmmaking in India.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/arun-devv-ai-media-consultant-india',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Arun Devv: Filmmaker & AI Production Consultant India | DP AI Studio',
    description: 'Profile of filmmaker and creative director Arun Devv on combining 20 years of media production with AI-assisted filmmaking in India.',
    url: 'https://defineperspective.in/blog/arun-devv-ai-media-consultant-india',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/arun-devv/arun-4.jpg',
        width: 1200,
        height: 630,
        alt: 'Arun Devv: Filmmaker & AI Production Consultant India | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
