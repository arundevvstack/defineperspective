import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'AI Theatre Ads in Kochi: Cinema Commercial Production | DP AI Studio',
  description: 'How brands in Kochi use AI-assisted cinema and theatre commercial production for multiplex campaigns across Kerala.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/ai-theatre-ads-kochi',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'AI Theatre Ads in Kochi: Cinema Commercial Production | DP AI Studio',
    description: 'How brands in Kochi use AI-assisted cinema and theatre commercial production for multiplex campaigns across Kerala.',
    url: 'https://defineperspective.in/blog/ai-theatre-ads-kochi',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/ai-tvc-kerala-houseboat.png',
        width: 1200,
        height: 630,
        alt: 'AI Theatre Ads in Kochi: Cinema Commercial Production | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
