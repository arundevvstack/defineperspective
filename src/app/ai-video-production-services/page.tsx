import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AIServiceTemplate from "@/components/ai-service-template";
import AIRetrievalLayer from "@/components/seo/AIRetrievalLayer";

const TITLE = "AI Video Production Services | AI Commercials & Brand Films";
const DESCRIPTION = "Professional AI video production services including AI TV commercials, AI product videos, AI fashion films, AI explainers, and branded content production.";
const CANONICAL = "https://defineperspective.in/ai-video-production-services";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI Video Production Services",
    "AI Commercial Services",
    "AI TVC Production",
    "AI Advertising Services",
    "AI Product Video Services"
  ],
  alternates: {
    canonical: CANONICAL
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    siteName: "DP AI Studio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DP AI Studio - AI Video Production Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function AIVideoProductionServicesPage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://defineperspective.in/#organization",
    "name": "DP AI Studios",
    "url": "https://defineperspective.in",
    "logo": "https://defineperspective.in/images/main-logo.png",
    "sameAs": [
      "https://facebook.com/defineperspectiveofficial/",
      "https://instagram.com/defineperspective/",
      "https://youtube.com/@DefinePerspective",
      "https://linkedin.com/company/defineperspective"
    ]
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://defineperspective.in/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "AI Video Production Services",
        "item": CANONICAL
      }
    ]
  };

  const services = [
    "AI TV Commercials",
    "AI Product Videos",
    "AI Fashion Films",
    "AI Explainers",
    "Branded Content Production"
  ];

  const benefits = [
    "Precision Art Direction",
    "Cinematic Camera Movements",
    "Hyper-Realistic Neural Textures",
    "Infinite Scale and Variations"
  ];

  const faqs = [
    {
      q: "What AI Video Production Services do you offer?",
      a: "We offer end-to-end cinematic AI video production services including AI TV commercials, AI product videos, AI fashion films, and generative AI visual storytelling."
    },
    {
      q: "Why choose your AI Commercial Services?",
      a: "Our AI commercial services combine proprietary neural workflows with traditional cinematic mastering, giving you broadcast-ready assets faster and more efficiently than legacy production methods."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          })
        }}
      />
      <AIRetrievalLayer 
        title="AI Video Production Services"
        region="India"
        entityId="ai-video-production-services"
        insights={services}
        category="Service Hub"
      />
      <AIServiceTemplate 
        categoryName="AI Services"
        currentPath="/ai-video-production-services"
        h1="AI Video Production Services"
        intro="Explore our comprehensive suite of professional AI video production services. We engineer high-performance AI commercials, product videos, and brand films."
        services={services}
        benefits={benefits}
        locationBlock="Delivering premium AI video production services to leading brands. Scale your visual content with our cinematic neural pipelines."
        faqs={faqs}
        type="ai"
      />
      <section className="bg-obsidian text-white py-20 px-6 md:px-12 border-t border-white/10">
        <div className="container mx-auto max-w-6xl space-y-14">
          <div className="p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-primary-accent/25 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary-accent">
              Service Overview
            </p>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              End-to-End AI Video &amp; Commercial Production
            </h2>
            <p className="text-sm md:text-base text-zinc-200 font-light leading-relaxed max-w-4xl">
              <strong>DP AI Studio (Define Perspective)</strong> delivers director-led AI video production services across India—including Kochi and Kerala—and the UAE. We pair creative strategy, visual development, AI-assisted scene generation, editing, colour grading, and sound design to produce television commercials, product films, luxury brand campaigns, and social video ads.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tight text-white">
                Formats &amp; Commercial Deliverables
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-300 font-light leading-relaxed">
                <li>• <strong>16:9 Widescreen Masters:</strong> Broadcast TVCs, YouTube brand films, and website hero commercials.</li>
                <li>• <strong>9:16 &amp; 1:1 Social Cutdowns:</strong> Reels, YouTube Shorts, and performance ad variations.</li>
                <li>• <strong>Multi-Language Localization:</strong> Malayalam, Tamil, Hindi, and English voiceover and subtitle versions.</li>
                <li>• <strong>Finished Audio &amp; Colour:</strong> Commercial music mix, sound design, and calibrated colour finishing.</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tight text-white">
                AI-Assisted vs. Conventional Production
              </h3>
              <p className="text-sm text-zinc-300 font-light leading-relaxed">
                Conventional location shoots remain essential for live-action documentary and on-location talent. AI-assisted and hybrid production gives brands greater flexibility when building imaginative environments, testing multiple creative concepts, or localizing campaigns without repeating physical set builds and travel.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-sm">
                <Link href="/ai-commercial-production-cost-india" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
                  View indicative commercial pricing <ArrowRight size={15} />
                </Link>
                <Link href="/ai-tvc-production" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                  Explore AI TVC production <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tight text-white">
              Structured Production Workflow
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { step: "01", t: "Creative Brief", d: "Align on commercial goals, target audience, and platform formats." },
                { step: "02", t: "Visual Lookbook", d: "Define mood, lighting references, product framing, and storyboards." },
                { step: "03", t: "AI / Hybrid Production", d: "Execute scenes via AI generation, CGI, or hybrid filmmaking per brief." },
                { step: "04", t: "Editorial & Sound", d: "Assemble pacing, colour grading, voiceover, and sound design." },
                { step: "05", t: "Campaign Delivery", d: "Export approved 16:9, 9:16, and regional language masters." },
              ].map((s) => (
                <div key={s.step} className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <span className="text-xs font-mono font-bold text-primary-accent block">STAGE {s.step}</span>
                  <h4 className="text-sm font-bold uppercase text-white">{s.t}</h4>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tight text-white">
              Selected Production Proof
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: "Red Chamber", cat: "Cinematic Case Study", href: "/case-studies/red-chamber-ai-music-video-production", desc: "Narrative virtual production showcasing character continuity and dramatic lighting." },
                { title: "SHE Diamond", cat: "Jewellery Commercial", href: "/portfolio/she-diamond", desc: "Luxury diamond commercial focused on reflections, facets, and editorial pacing." },
                { title: "BB Serum TVC", cat: "Beauty & Skincare", href: "/portfolio/bb-serum-tvc", desc: "Macro liquid optics and clinical lighting produced in Kochi." },
                { title: "Kumbayah Kombucha", cat: "Food & Beverage", href: "/portfolio/kumbayah-kombucha", desc: "Product commercial combining packaging fidelity and dynamic liquid motion." },
              ].map((p) => (
                <Link key={p.href} href={p.href} className="group p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/40 transition-all space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary-accent">{p.cat}</span>
                  <h4 className="text-base font-black uppercase text-white group-hover:text-primary-accent transition-colors">{p.title}</h4>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">{p.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-black uppercase tracking-tight text-white">
              Additional Service Questions
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  q: "Which industries use your AI video production services?",
                  a: "We work across jewellery, fashion, beauty and skincare, consumer products, food and beverage, real estate, and B2B corporate storytelling."
                },
                {
                  q: "Can we combine AI visuals with real product shots or CGI?",
                  a: "Yes. Depending on your brief, we select AI-assisted filmmaking, CGI product visualization, or a hybrid workflow to preserve exact product geometry and labels."
                },
                {
                  q: "How do we start a project with DP AI Studio?",
                  a: "Share your campaign brief, target platforms, and timeline through our enquiry page so our producers can recommend the right format and quotation."
                }
              ].map((item) => (
                <div key={item.q} className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <h4 className="text-base font-bold text-white">{item.q}</h4>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap gap-6 text-sm">
            <Link href="/ai-studios" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
              Explore DP AI Studio divisions <ArrowRight size={15} />
            </Link>
            <Link href="/ai-luxury-brand-films" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              Luxury AI brand films <ArrowRight size={15} />
            </Link>
            <Link href="/locations/kerala" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              Kerala video production <ArrowRight size={15} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 text-white underline hover:text-primary-accent font-medium">
              Discuss your campaign <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
