import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Rocket, Layers, MonitorPlay, Wallet } from "lucide-react";
import AuthorityPageTemplate from "@/components/seo/AuthorityPageTemplate";
import { INDUSTRY_DATA } from "@/constants/seo-data";

const data = INDUSTRY_DATA.startup;

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  keywords: [
    "AI Startup Commercials India",
    "High-Impact Startup Pitch Videos",
    "SaaS Brand Storytelling India",
    "Startup Video Ad Agency",
    "AI Product Demos for Startups",
    "DP AI Studio Startups"
  ],
  alternates: {
    canonical: "https://defineperspective.in/ai-startup-commercials"
  }
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "AI Startup Commercial Production",
  "provider": {
    "@type": "Organization",
    "name": "Define Perspective (DP AI Studio)"
  },
  "serviceType": "Startup Video Production",
  "description": "High-velocity AI commercials and cinematic brand films for India's innovative startup ecosystem.",
  "areaServed": "India"
};

const startupFaqs = [
  {
    q: "What types of videos does DP AI Studio produce for startups?",
    a: "We produce startup launch films, product demonstration commercials, app and SaaS explainers, and vertical social campaign ads designed for founders launching new products or entering new markets."
  },
  {
    q: "How does AI-assisted production support budget-conscious startups?",
    a: "By reducing physical location, set-build, and travel overheads, AI-assisted and hybrid filmmaking allows early-stage and growth-stage teams to direct more of their budget toward creative direction, story clarity, and multi-format campaign assets."
  },
  {
    q: "Can we start with a focused vertical social ad before a full brand film?",
    a: "Yes. Many startups begin with focused 9:16 vertical product hooks for Reels and Shorts before expanding into a 16:9 widescreen launch commercial as campaigns scale."
  },
  {
    q: "Which regions do you support for startup commercial production?",
    a: "We work with startups across Kochi, Trivandrum, Bengaluru, Mumbai, Hyderabad, Delhi, and across India, as well as founder teams in the UAE."
  }
];

export default function StartupPage() {
  return (
    <AuthorityPageTemplate
      title="Startup Authority"
      headline={data.headline}
      subheadline={data.subheadline}
      aiSummary="Define Perspective (DP AI Studio) produces high-impact AI commercials and brand films for India's startup ecosystem. We provide high-velocity growth storytelling that helps startups scale and secure funding."
      industry="Startups & Innovation"
      contentTitle="High-Velocity Growth Storytelling"
      contentBody={data.contentBody}
      schema={schema}
      theme="theme-blue"
      videoId="HuX40LSwF7M"
      faqs={startupFaqs}
      enrichmentSlot={
        <section className="section-pad bg-obsidian border-t border-white/5">
          <div className="container-max space-y-16">
            <div className="p-8 md:p-12 rounded-3xl bg-white/[0.03] border border-primary-accent/20 space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-primary-accent font-bold block">
                Startup Commercial Production Overview
              </span>
              <p className="text-base md:text-lg text-zinc-200 leading-relaxed max-w-4xl">
                <strong>Define Perspective (DP AI Studio)</strong> helps emerging brands and startups in India—including Kochi, Trivandrum, Bengaluru, Mumbai, and Hyderabad—launch with studio-grade commercial films, product demonstrations, app explainers, and social video campaigns built around clear messaging and practical budgets.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Rocket,
                  title: "Launch Films",
                  desc: "Flagship 16:9 brand and product launch commercials built for website hero sections, YouTube, and investor decks."
                },
                {
                  icon: MonitorPlay,
                  title: "Product & App Explainers",
                  desc: "Clear visual walkthroughs that communicate software workflows, physical product benefits, and customer value."
                },
                {
                  icon: Layers,
                  title: "Social Campaign Assets",
                  desc: "9:16 vertical Reels, Shorts, and creative variations structured for paid social testing and organic launches."
                },
                {
                  icon: Wallet,
                  title: "Budget-Conscious Scoping",
                  desc: "Flexible production tiers starting from focused short vertical ads up to multi-scene widescreen commercials."
                }
              ].map((card) => (
                <div key={card.title} className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
                  <div className="h-10 w-10 rounded-xl bg-primary-accent/10 text-primary-accent flex items-center justify-center">
                    <card.icon size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">{card.title}</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                <h2 className="text-lg font-black uppercase tracking-tight text-white">
                  What Startups Need to Begin
                </h2>
                <ul className="space-y-2 text-sm text-zinc-300 font-light leading-relaxed">
                  <li>• Product brief, target customer, and campaign objective</li>
                  <li>• Brand guidelines, logos, and packaging or app UI references</li>
                  <li>• Required aspect ratios (9:16 social, 16:9 web/YouTube) and target launch window</li>
                </ul>
              </div>
              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                <h2 className="text-lg font-black uppercase tracking-tight text-white">
                  Practical Production Considerations
                </h2>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  AI-assisted production is strongest for concept-led launch stories, imaginative product worlds, and rapid social variations. When a startup brief requires unscripted live customer interviews or physical founder documentary footage, we recommend combining or choosing live-action production accordingly.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.25em] text-primary-accent">
                    Verified Commercial Work
                  </span>
                  <h2 className="text-2xl md:text-4xl font-black uppercase text-white tracking-tight mt-2">
                    Relevant Brand &amp; Product Productions
                  </h2>
                </div>
                <Link href="/ai-commercial-production-cost-india" className="text-xs font-mono uppercase tracking-widest text-primary-accent hover:underline inline-flex items-center gap-2">
                  View Indicative Pricing <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <Link href="/portfolio/kumbayah-kombucha" className="group p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/40 transition-all space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary-accent">D2C Beverage</span>
                  <h3 className="text-xl font-black uppercase text-white group-hover:text-primary-accent transition-colors">
                    Kumbayah Kombucha
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Product-led beverage commercial combining packaging fidelity, liquid motion, and brand storytelling.
                  </p>
                </Link>

                <Link href="/portfolio/dotspace-commercial" className="group p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/40 transition-all space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary-accent">Workspace &amp; B2B</span>
                  <h3 className="text-xl font-black uppercase text-white group-hover:text-primary-accent transition-colors">
                    Dotspace Commercial
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Commercial brand film crafted to showcase modern workspace environments and business positioning.
                  </p>
                </Link>

                <Link href="/portfolio/bb-serum-tvc" className="group p-8 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/40 transition-all space-y-3">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary-accent">Skincare &amp; D2C</span>
                  <h3 className="text-xl font-black uppercase text-white group-hover:text-primary-accent transition-colors">
                    BB Serum TVC
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    Cosmetics commercial pairing macro liquid optics, clinical lighting, and 30s commercial finishing.
                  </p>
                </Link>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap gap-6 text-sm">
                <Link href="/services/explainer-video" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
                  Explore SaaS &amp; product explainer videos <ArrowRight size={15} />
                </Link>
                <Link href="/ai-video-production-services" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                  View AI video production services <ArrowRight size={15} />
                </Link>
                <Link href="/ai-commercial-production-cost-india" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                  Commercial production pricing guide <ArrowRight size={15} />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 text-white underline hover:text-primary-accent font-medium">
                  Discuss your startup launch <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      }
    />
  );
}
