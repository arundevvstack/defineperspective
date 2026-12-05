import type { Metadata } from "next";
import ClientContent from "./ClientContent";

export const metadata: Metadata = {
  title: 'CGI vs Reality: The Virtual Production Revolution | DP AI Studio',
  description: 'Comparing virtual production, CGI, and real-time environments for modern commercial filmmaking and brand shoots.',
  alternates: {
    canonical: 'https://defineperspective.in/blog/virtual-production-revolution',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'CGI vs Reality: The Virtual Production Revolution | DP AI Studio',
    description: 'Comparing virtual production, CGI, and real-time environments for modern commercial filmmaking and brand shoots.',
    url: 'https://defineperspective.in/blog/virtual-production-revolution',
    type: "article",
    siteName: "DP AI Studio",
    images: [
      {
        url: '/images/blog/virtual-prod-hero.png',
        width: 1200,
        height: 630,
        alt: 'CGI vs Reality: The Virtual Production Revolution | DP AI Studio',
      },
    ],
  },
};

export default function Page() {
  return <ClientContent />;
}
