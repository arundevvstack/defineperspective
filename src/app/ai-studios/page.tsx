import Link from "next/link";
import { Metadata } from "next";
import GlassNavbar from "@/components/glass-navbar";
import {
  Cpu,
  Sparkles,
  Wand2,
  Globe,
  Zap,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
export const metadata: Metadata = {
  title: "Best AI Video Production Company in Kerala | DP AI Studio India",
  description:
    "DP AI Studios is a premier AI video production company. We specialize in generative AI video, photorealistic avatars, and high-velocity CGI virtual production for ambitious global brands.",
  keywords: [
    "AI video production company",
    "best AI video production company India",
    "AI video production agency Kerala",
    "DP AI Studios",
    "generative AI media production",
  ],
};

export default function AIStudiosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI Video Production Services",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Define Perspective",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kochi/Trivandrum",
        "addressRegion": "Kerala",
        "addressCountry": "IN"
      }
    },
    "description": "Professional AI video production services including generative video, AI avatars, and virtual production for high-growth brands.",
    "areaServed": ["India", "USA", "UK", "UAE"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "AI Media Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Generative AI Video Production"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "AI CGI & Virtual Production"
          }
        }
      ]
    }
  };

  return (
    <main className="min-h-screen bg-obsidian text-white pt-40 px-6 md:px-12 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <GlassNavbar /> {/* Cinematic Backgrounds */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-transparent border-2 border-primary-accent/10 blur-[200px] rounded-full pointer-events-none hover:bg-transparent    transition-all duration-300" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-transparent border-2 border-primary-accent/10 blur-[180px] rounded-full pointer-events-none hover:bg-transparent    transition-all duration-300" />
      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* 1. HERO */}
        <header className="mb-20 text-center flex flex-col items-center">
          <div className="h-14 w-14 rounded-2xl border border-primary-accent/60 bg-white/[0.03] flex items-center justify-center text-primary-accent mb-8">
            <Cpu size={28} />
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-primary-accent mb-4">
            DP AI Studio
          </p>
          <h1 className="text-6xl md:text-[9.6rem] font-blacker uppercase mb-8 leading-[0.8] text-white">
            DP AI
            <span className="text-primary-accent italic">Studios_</span>
          </h1>
          <p className="text-xl md:text-3xl font-bold tracking-tight text-white max-w-3xl mb-5">
            AI-powered commercial film, advertising and visual production.
          </p>
          <p className="text-base md:text-xl text-zinc-300 font-light max-w-3xl leading-relaxed">
            A creative production studio combining filmmaking, cinematic storytelling, creative direction and emerging AI production technology to create commercial visuals for brands.
          </p>
        </header>

        {/* 2. PRODUCTION CAPABILITIES */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-white/[0.02]">
          <div className="max-w-3xl mb-8 space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
              Production Capabilities
            </p>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              Commercial Film & Visual Production Services
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: "AI Commercial Films", href: "/ai-commercial-production-india" },
              { name: "AI Product Advertising", href: "/ai-product-commercials" },
              { name: "Brand Films", href: "/ai-luxury-brand-films" },
              { name: "Cinematic Advertising", href: "/ai-tvc-production" },
              { name: "AI Fashion Films", href: "/ai-fashion-commercials" },
              { name: "AI Jewellery Commercials", href: "/ai-jewellery-commercials" },
              { name: "AI Product Films", href: "/ai-product-commercials" },
              { name: "Social Media Campaign Films", href: "/ai-reel-production" },
              { name: "CGI & Virtual Production", href: "/services/cgi-virtual-production" },
              { name: "AI-Powered Visual Storytelling", href: "/ai-video-production-services" },
            ].map((cap) => (
              <Link
                key={cap.name}
                href={cap.href}
                className="group p-4 rounded-2xl border border-white/10 bg-black/30 hover:border-primary-accent/50 transition-colors flex items-center justify-between gap-3"
              >
                <span className="text-xs font-bold uppercase tracking-wide text-zinc-200 group-hover:text-white">
                  {cap.name}
                </span>
                <ArrowRight size={14} className="text-zinc-500 group-hover:text-primary-accent shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </section>

        {/* 3. OUR PRODUCTION DIVISIONS */}
        <section className="mb-20 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
              Our Production Divisions
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              Two Dedicated Production Units
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "AI Media Production",
                href: "/ai-video-production-services",
                icon: Sparkles,
                cta: "Explore AI Media Production",
                desc: "Cinematic AI-powered commercial production, advertising films, brand storytelling, product campaigns and creative visual content built for modern brand communication.",
              },
              {
                title: "CGI & Virtual Production",
                href: "/services/cgi-virtual-production",
                icon: Wand2,
                cta: "Explore CGI & Virtual Production",
                desc: "CGI product visuals, digital environments, visual effects, virtual production and high-end visual creation tailored to complex brand and commercial briefs.",
              },
            ].map((pillar, pIdx) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group cursor-pointer relative p-10 rounded-[2.5rem] border border-white/10 bg-white/[0.03] overflow-hidden transition-all duration-300 hover:border-primary-accent/50"
              >
                <div className="mb-8 h-14 w-14 rounded-2xl border border-primary-accent/40 bg-primary-accent/10 flex items-center justify-center text-primary-accent group-hover:scale-105 transition-transform">
                  <pillar.icon size={28} />
                </div>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-4">
                  {pillar.title}
                </h3>
                <p className="text-base text-zinc-400 font-light leading-relaxed mb-8">
                  {pillar.desc}
                </p>
                <div className="flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-zinc-200 group-hover:text-primary-accent transition-colors">
                  {pillar.cta}
                  <ArrowRight size={15} className="group-hover:translate-x-1.5 transition-transform" />
                </div>
                <span className="absolute -right-6 -bottom-10 text-[9rem] font-black text-white/[0.04] pointer-events-none italic">
                  0{pIdx + 1}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. CREATIVE & PRODUCTION EXPERTISE */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-white/[0.02]">
          <div className="max-w-3xl mb-8 space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
              Creative & Production Expertise
            </p>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              Filmmaking Craft Across Every Stage
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Creative concept and campaign development",
              "Art direction and visual development",
              "Cinematic storytelling",
              "AI-assisted filmmaking",
              "Product and material visualisation",
              "Camera, lighting and composition design",
              "Editing, compositing and finishing",
              "Sound design and commercial delivery",
            ].map((item) => (
              <div
                key={item}
                className="p-5 rounded-2xl border border-white/10 bg-black/30 flex items-start gap-3"
              >
                <CheckCircle2 size={16} className="text-primary-accent shrink-0 mt-0.5" />
                <span className="text-sm text-zinc-300 font-light leading-snug">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. SELECTED WORK / PRODUCTION PROOF */}
        <section className="mb-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
                Selected Work
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                Production Proof & Portfolio
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-300 hover:text-primary-accent transition-colors"
            >
              View Full Portfolio <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/case-studies/red-chamber-ai-music-video-production"
              className="group rounded-[2rem] border border-white/10 bg-white/[0.03] overflow-hidden hover:border-primary-accent/50 transition-all"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src="/images/casestudy/redchanber/Cinematic_Mood_Lighting_Flow_Prompt_202605061655.jpeg"
                  alt="Red Chamber cinematic AI production frame"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7 space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-primary-accent">
                  Cinematic Case Study
                </p>
                <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-primary-accent transition-colors">
                  Red Chamber
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Narrative-driven AI music video and virtual production exploring moody lighting, camera framing, and character continuity.
                </p>
              </div>
            </Link>

            <Link
              href="/portfolio/kumbayah-kombucha"
              className="group rounded-[2rem] border border-white/10 bg-white/[0.03] overflow-hidden hover:border-primary-accent/50 transition-all"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <Image
                  src="/images/clients/kumbayah/product-splash.jpg"
                  alt="Kumbayah Kombucha commercial product visual"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7 space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-primary-accent">
                  Food & Beverage Commercial
                </p>
                <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-primary-accent transition-colors">
                  Kumbayah Kombucha
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Product-focused beverage campaign combining packaging fidelity, liquid motion, and commercial brand direction.
                </p>
              </div>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "SHE Diamond",
                category: "Jewellery Commercial",
                href: "/portfolio/she-diamond",
                desc: "Fine diamond jewellery commercial focused on light dispersion, reflections, and editorial pacing.",
              },
              {
                title: "BB Serum TVC",
                category: "Beauty & Skincare",
                href: "/portfolio/bb-serum-tvc",
                desc: "Cosmetics commercial pairing macro liquid optics, clinical lighting, and skin-tone finishing.",
              },
              {
                title: "STILL — AI Fashion Film",
                category: "DP WestVogue Fashion Film",
                href: "/portfolio/still-ai-fashion-film",
                desc: "Editorial AI fashion film exploring fabric texture, atmosphere, and composed visual rhythm.",
              },
              {
                title: "Banaras Silk",
                category: "Heritage Fashion & Textile",
                href: "/portfolio/banaras-silk",
                desc: "Luxury textile and fashion storytelling celebrating handloom drape, detail, and colour.",
              },
            ].map((work) => (
              <Link
                key={work.href}
                href={work.href}
                className="group p-6 rounded-3xl border border-white/10 bg-white/[0.02] hover:border-primary-accent/40 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-primary-accent">
                    {work.category}
                  </p>
                  <h3 className="text-base font-black uppercase tracking-tight text-white group-hover:text-primary-accent transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {work.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-zinc-300 group-hover:text-white">
                  View Project <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. EXPERIENCE & DIFFERENTIATION */}
        <section className="mb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
                Experience & Differentiation
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase leading-none">
                Why <span className="text-primary-accent italic">DP AI Studio</span>
              </h2>
            </div>
            <ul className="space-y-5">
              {[
                {
                  num: "01",
                  t: "20 Years of Media Industry Experience",
                  d: "Founded as Define Perspective in 2015 and backed by 20 years of hands-on media and production work.",
                },
                {
                  num: "02",
                  t: "Film & Commercial Production Knowledge",
                  d: "Grounded in real filmmaking, advertising briefs, camera language, lighting, and editorial pacing.",
                },
                {
                  num: "03",
                  t: "Cinematic Visual Storytelling",
                  d: "Every commercial is built around story, composition, material realism, and brand tone—not generic prompts.",
                },
                {
                  num: "04",
                  t: "Creative Direction & Production Expertise",
                  d: "Senior creative direction guiding visual development, art direction, colour grading, and sound finishing.",
                },
                {
                  num: "05",
                  t: "AI Integrated Into Professional Workflows",
                  d: "Traditional filmmaking sensibility combined with AI, CGI, and hybrid production tools selected per project.",
                },
              ].map((item) => (
                <li key={item.num} className="flex gap-5">
                  <span className="text-xs font-mono font-bold text-primary-accent shrink-0 mt-1">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold uppercase tracking-wider text-white mb-1">
                      {item.t}
                    </h3>
                    <p className="text-sm text-zinc-400 font-light leading-relaxed">
                      {item.d}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-xl">
            <Image
              src="/images/kerala-ai-studio-cinematic.png"
              alt="DP AI Studio cinematic commercial film production"
              fill
              className="object-cover"
              priority
            />
          </div>
        </section>

        {/* 7. INDUSTRIES & BRAND APPLICATIONS */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-white/[0.02]">
          <div className="max-w-3xl mb-8 space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
              Industries & Brand Applications
            </p>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              Commercial Sectors We Produce For
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              "Fashion & lifestyle",
              "Beauty & skincare",
              "Jewellery",
              "Consumer products",
              "Food & beverage",
              "Real estate",
              "Corporate & institutional",
              "Advertising & brand campaigns",
            ].map((sector) => (
              <div
                key={sector}
                className="p-4 rounded-2xl border border-white/10 bg-black/30 text-sm font-medium text-zinc-200"
              >
                {sector}
              </div>
            ))}
          </div>
        </section>

        {/* 8. OUR PROCESS */}
        <section className="mb-20 p-8 md:p-12 rounded-[2.5rem] border border-white/10 bg-white/[0.02]">
          <div className="max-w-3xl mb-8 space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
              Our Process
            </p>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              A Structured Studio Production Workflow
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { step: "01", title: "Brief & Discovery", desc: "Align on commercial goals, audience, deliverables, and timeline." },
              { step: "02", title: "Creative Strategy & Concept", desc: "Develop campaign narrative, treatment, and visual direction." },
              { step: "03", title: "Visual Development", desc: "Establish moodboards, key frames, lighting, and product styling." },
              { step: "04", title: "AI / Hybrid Production", desc: "Execute scenes via AI filmmaking, CGI, or hybrid production." },
              { step: "05", title: "Editing & Finishing", desc: "Refine pacing, compositing, colour grading, and sound design." },
              { step: "06", title: "Final Delivery", desc: "Export approved campaign masters across required formats." },
            ].map((stage) => (
              <div
                key={stage.step}
                className="p-5 rounded-2xl border border-white/10 bg-black/30 space-y-2"
              >
                <span className="text-xs font-mono text-primary-accent block">
                  {stage.step}
                </span>
                <h3 className="text-xs font-black uppercase tracking-wider text-white">
                  {stage.title}
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. FINAL CTA */}
        <div className="py-20 text-center border-t border-white/10">
          <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent mb-4">
            Collaborate With DP AI Studio
          </p>
          <h2 className="text-4xl md:text-6xl font-black uppercase mb-6 text-white leading-[0.95]">
            Discuss Your Next <span className="text-primary-accent italic">Commercial Production</span>
          </h2>
          <p className="text-base md:text-lg text-zinc-400 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Partner with our studio for commercial film production, AI advertising campaigns, product films, brand films, and creative collaborations.
          </p>
          <Link
            href="/contact?subject=AI Studio Project Inquiry"
            className="inline-flex h-16 px-12 rounded-full bg-transparent border-2 border-primary-accent text-zinc-100 font-black uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-xl items-center justify-center gap-3"
          >
            Discuss Your Project <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}
