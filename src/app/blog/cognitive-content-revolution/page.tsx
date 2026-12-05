import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'The Cognitive Content Revolution in Video Production | DP AI Studio',
  description: 'Exploring how generative and neural-assisted workflows are reshaping commercial video production and visual storytelling.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/cognitive-content-revolution',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'The Cognitive Content Revolution in Video Production | DP AI Studio',
    description: 'Exploring how generative and neural-assisted workflows are reshaping commercial video production and visual storytelling.',
    url: 'https://defineperspective.in/blog/cognitive-content-revolution',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/cognitive-hero.png',
        width: 1200,
        height: 630,
        alt: 'The Cognitive Content Revolution in Video Production | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
