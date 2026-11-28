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
        
        <header className="mb-32 text-center flex flex-col items-center">
          <div className="h-16 w-16 rounded-2xl bg-transparent border-2 border-primary-accent flex items-center justify-center text-primary-accent-fg mb-10 shadow-xl transition-all duration-300">
            <Cpu size={36} />
          </div>
          <h1 className="text-6xl md:text-[9.6rem] font-blacker uppercase mb-10 leading-[0.8] text-white">
            DP AI
            <span className="text-primary-accent italic">Studios_</span>
          </h1>
          <p className="text-sm md:text-base font-mono uppercase tracking-[0.28em] text-primary-accent mb-6">
            Cinematic Storytelling. AI-Powered Production. Built for Brands.
          </p>
          <p className="text-lg md:text-2xl text-zinc-300 font-light max-w-3xl leading-relaxed">
            Founded as Define Perspective in 2015 and backed by 20 years of media-industry experience, DP AI Studio combines cinematography, creative direction, and emerging AI workflows to craft commercials, brand films, product campaigns, fashion films, and visual stories for modern brands.
          </p>
        </header>

        {/* Section 2: Production Capabilities */}
        <div className="grid md:grid-cols-2 gap-12 mb-36">
          {[
            {
              title: "AI Media Production",
              href: "/ai-video-production-services",
              icon: Sparkles,
              color: "from-primary-accent to-primary-accent",
              cta: "Explore AI Media Production",
              desc: "AI commercial films, brand campaigns, product advertisements, fashion films, and editorial storytelling—crafted with AI-generated environments, visual campaign development, and cinematic post-production.",
            },
            {
              title: "CGI & Virtual Production",
              href: "/services/cgi-virtual-production",
              icon: Wand2,
              color: "from-primary-accent to-primary-accent",
              cta: "Explore CGI & Virtual Production",
              desc: "CGI product visuals, virtual environments, digital set creation, product visualization, cinematic compositing, and hybrid VFX workflows built for visual experimentation and commercial precision.",
            },
          ].map((pillar, pIdx) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="group cursor-pointer relative p-12 rounded-[4rem] border border-white/5 bg-white/5 backdrop-blur-3xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(var(--accent-rgb),0.15)]"
            >
              <div
                className={`mb-10 h-16 w-16 rounded-2xl bg-gradient-to-tr ${pillar.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}
              >
                <pillar.icon size={32} />
              </div>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-6 transition-colors">
                {pillar.title}
              </h2>
              <p className="text-lg text-zinc-400 font-light leading-relaxed mb-10">
                {pillar.desc}
              </p>
              <div className="flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-zinc-300 group-hover:text-primary-accent transition-colors">
                {pillar.cta}
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-2 transition-transform"
                />
              </div>
              <span className="absolute -right-8 -bottom-12 text-[12rem] font-black text-white/5 pointer-events-none italic">
                0{pIdx + 1}
              </span>
            </Link>
          ))}
        </div>

        {/* Section 3: Why DP AI Studio */}
        <section className="mb-36 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <h2 className="text-4xl md:text-6xl font-black uppercase leading-none">
              Why <br />
              <span className="text-primary-accent italic">DP AI Studio</span>
            </h2>
            <ul className="space-y-8">
              {[
                {
                  num: "01",
                  t: "Filmmaking First",
                  d: "AI is a production tool. Story, composition, lighting, camera movement, emotion, and visual craft remain fundamental to every frame.",
                },
                {
                  num: "02",
                  t: "Media Industry Experience",
                  d: "A production team with real filmmaking and commercial media experience since 2015—and 20 years in the industry—not just AI prompt generation.",
                },
                {
                  num: "03",
                  t: "Cinematic Craft",
                  d: "Visual development, art direction, cinematography principles, lighting, material realism, editing, colour grading, and sound finishing.",
                },
                {
                  num: "04",
                  t: "Flexible Production",
                  d: "AI, traditional production, CGI, VFX, and hybrid workflows selected according to each project's creative and commercial requirements.",
                },
                {
                  num: "05",
                  t: "Built for Commercial Storytelling",
                  d: "Visual content designed for advertising, brand communication, product launches, digital platforms, and genuine audience engagement.",
                },
              ].map((item) => (
                <li key={item.num} className="flex gap-6 group">
                  <div className="text-xs font-mono font-bold text-primary-accent shrink-0 mt-1.5">
                    {item.num}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold uppercase tracking-wider text-white mb-1.5">
                      {item.t}
                    </h3>
                    <p className="text-zinc-400 font-light leading-relaxed">
                      {item.d}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-square rounded-[4rem] overflow-hidden border border-white/5 shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop"
              alt="AI video production company in Kerala - DP AI Studio"
              fill
              className="object-cover transition-transform duration-700 hover:scale-110"
              priority
            />
            <div className="absolute inset-0 bg-transparent border-2 border-primary-accent/10 transition-all duration-300" />
          </div>
        </section>

        {/* Section 4: Our Production Approach */}
        <section className="mb-36 p-10 md:p-16 rounded-[3.5rem] border border-white/10 bg-white/[0.02]">
          <div className="max-w-3xl mb-12 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
              Our Production Approach
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              Crafted Around the Project Brief
            </h2>
            <p className="text-zinc-400 font-light leading-relaxed">
              Every production is shaped by its creative goals—combining AI tools, CGI, or hybrid filmmaking where each stage adds the most value.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              {
                step: "01",
                title: "Creative Strategy",
                desc: "Understand the brand, commercial objective, audience, and creative direction.",
              },
              {
                step: "02",
                title: "Visual Development",
                desc: "Build concepts, mood, visual style, key frames, and lookbook references.",
              },
              {
                step: "03",
                title: "AI & Film Production",
                desc: "Execute through AI generation, cinematic production techniques, CGI, or hybrid workflows.",
              },
              {
                step: "04",
                title: "Post-Production",
                desc: "Editing, compositing, colour grading, sound design, motion, and final finishing.",
              },
              {
                step: "05",
                title: "Delivery",
                desc: "Deliver the approved formats and aspect ratios for the intended campaign.",
              },
            ].map((stage) => (
              <div
                key={stage.step}
                className="p-6 rounded-3xl border border-white/10 bg-black/30 space-y-3"
              >
                <span className="text-xs font-mono text-primary-accent block">
                  {stage.step}
                </span>
                <h3 className="text-sm font-black uppercase tracking-wider text-white">
                  {stage.title}
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Selected Work / Portfolio Proof */}
        <section className="mb-36 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent">
                Selected Work
              </p>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                Productions Across Commercial & Editorial Film
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-300 hover:text-primary-accent transition-colors"
            >
              View Full Portfolio <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "SHE Diamond",
                category: "Jewellery Commercial",
                href: "/portfolio/she-diamond",
                desc: "Fine diamond jewellery commercial focused on light dispersion, reflections, and editorial pacing.",
              },
              {
                title: "BB Serum TVC",
                category: "Product Advertisement",
                href: "/portfolio/bb-serum-tvc",
                desc: "Cosmetics commercial pairing macro liquid optics, clinical lighting, and skin-tone finishing.",
              },
              {
                title: "STILL — AI Fashion Film",
                category: "Fashion Storytelling",
                href: "/portfolio/still-ai-fashion-film",
                desc: "Editorial AI fashion film exploring fabric texture, atmosphere, and composed visual rhythm.",
              },
              {
                title: "Red Chamber",
                category: "Cinematic Case Study",
                href: "/case-studies/red-chamber-ai-music-video-production",
                desc: "Narrative-driven virtual production showcasing character continuity and dramatic lighting.",
              },
            ].map((work) => (
              <Link
                key={work.href}
                href={work.href}
                className="group p-7 rounded-3xl border border-white/10 bg-white/[0.03] hover:border-primary-accent/40 transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-primary-accent">
                    {work.category}
                  </p>
                  <h3 className="text-lg font-black uppercase tracking-tight text-white group-hover:text-primary-accent transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {work.desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-zinc-300 group-hover:text-white">
                  Explore Project <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 6: Final CTA */}
        <div className="py-32 text-center border-t border-white/5">
          <h2 className="text-5xl md:text-8xl font-black uppercase mb-8 text-white leading-[0.9]">
            Let&apos;s Create Something <br />
            <span className="text-primary-accent italic">Unexpected.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
            Have a product, campaign, or story to bring to life? Let&apos;s explore the possibilities of cinematic AI production.
          </p>
          <Link
            href="/contact?subject=AI Studio Project Inquiry"
            className="inline-flex h-20 px-14 rounded-full bg-transparent border-2 border-primary-accent text-zinc-100 font-black uppercase tracking-widest text-base hover:scale-105 active:scale-95 transition-all shadow-xl items-center justify-center gap-3"
          >
            Discuss Your Project <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </main>
  );
}
