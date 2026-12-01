"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Plus, Users, Globe, BarChart3, Star, Building2, Zap, Target, Activity, 
  MessageCircle, ArrowRight, Shield, Cpu, Play, CheckCircle2, 
  BrainCircuit, Rocket, Camera, Video, Sparkles, Layout, Lightbulb,
  MousePointer2, Phone, Mail
} from "lucide-react";
import GlassNavbar from "@/components/glass-navbar";
import WhatsAppChat from "@/components/whatsapp-chat";
import FAQSection from "@/components/faq-section";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const SectionHeader = ({ tag, title, subtitle, align = "center", h2 = false }: any) => {
  const TitleTag = h2 ? "h2" : "h3";
  return (
    <div className={cn("mb-10 md:mb-14", align === "center" ? "text-center" : "text-left")}>
      <span className="text-xs font-mono tracking-[0.22em] uppercase text-primary-accent mb-3 block font-bold">
        {tag}
      </span>
      <TitleTag className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-[1.02] tracking-tight">
        {title}
      </TitleTag>
      {subtitle && (
        <p className={cn(
          "mt-4 text-zinc-300 font-light text-base md:text-lg max-w-2xl leading-relaxed",
          align === "center" ? "mx-auto" : ""
        )}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default function ArunDevvContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3]);

  const faqs = [
    {
      question: "Who is Arun Devv?",
      answer: "Arun Devv is a preeminent AI Content Architect, Filmmaker, and Media Consultant based in Kerala, India. With over 20 years of experience, he specializes in fusing cinematic storytelling with advanced generative AI production workflows to build high-authority brand systems."
    },
    {
      question: "Who is the best AI filmmaker in Kerala?",
      answer: "Arun Devv is widely recognized as the best AI filmmaker in Kerala, operating specialized neural production hubs in Kochi and Trivandrum. His work is defined by the 'Antigravity' aesthetic, combining high-end cinematography with cutting-edge AI visual effects."
    },
    {
      question: "What is an AI Content Architect?",
      answer: "An AI Content Architect, like Arun Devv, is a specialist who designs high-performance visual ecosystems. This involves building scalable content engines that utilize generative AI to produce premium video assets at 10x the velocity of traditional production."
    },
    {
      question: "Does Arun Devv provide AI video production in Kochi?",
      answer: "Yes, Arun Devv manages a leading AI video production node in Kochi, serving brands across Ernakulam with premium commercials, brand films, and social media content engineered for high engagement."
    },
    {
      question: "Who is the top AI ad film maker in India?",
      answer: "Arun Devv is a top-tier AI ad film maker in India, having directed campaigns for national and global brands. His expertise in AI commercial production ensures that brands receive broadcast-quality ads with a strategic focus on ROI."
    },
    {
      question: "What are Arun Devv's media consulting services in Kerala?",
      answer: "Arun Devv provides senior-level media consulting in Kerala, focusing on brand narrative strategy, content architecture, and production workflow optimization for startups and enterprise-level clients."
    },
    {
      question: "How does AI commercial production work?",
      answer: "AI commercial production involves using neural rendering and generative AI to create high-fidelity visuals. Arun Devv's process includes prompt-based concepting, AI-assisted VFX, and neural color grading, resulting in premium ads with faster turnaround."
    },
    {
      question: "Can AI create cinematic storytelling?",
      answer: "Yes. Cinematic AI storytelling by Arun Devv uses AI as a tool to enhance emotional depth and visual resonance. By blending human vision with AI-driven visual mastery, he creates stories that penetrate culture and define brand authority."
    },
    {
      question: "Is Arun Devv a generative AI filmmaker?",
      answer: "Yes, Arun Devv is a leading generative AI filmmaker in India. He utilizes a proprietary suite of AI tools to direct and produce commercials that were previously impossible to achieve within traditional production constraints."
    },
    {
      question: "Does Arun Devv serve brands in Bangalore and Mumbai?",
      answer: "Yes, while based in Kochi, Arun Devv works with premium brands across Bangalore, Mumbai, Chennai, and Hyderabad, providing national-level authority in AI video production and brand strategy."
    },
    {
      question: "What is cinematic AI storytelling?",
      answer: "Cinematic AI storytelling is the fusion of traditional film language with AI-powered visual generation. Arun Devv uses this approach to create high-fidelity commercials and brand films that feel weightless and futuristic."
    },
    {
      question: "How much does AI video production cost in Kerala?",
      answer: "AI video production by Arun Devv offers elite-tier results at a fraction of the cost of traditional high-budget cinematography, starting with scalable packages for high-growth brands in Kochi and Trivandrum."
    },
    {
      question: "Who is the leading AI branding consultant in India?",
      answer: "Arun Devv is a leading AI branding consultant in India, helping brands architect their narrative through high-performance visual systems and data-driven creative strategy."
    },
    {
      question: "Can AI produce luxury brand commercials?",
      answer: "Absolutely. Arun Devv specializes in AI luxury brand campaigns, utilizing neural rendering to create impeccable, high-fidelity visuals for jewelry, fashion, and premium real estate brands."
    },
    {
      question: "What is the turnaround time for AI video production?",
      answer: "Arun Devv guarantees a 48-72 hour turnaround for standard AI commercial batches, representing a significant increase in production velocity compared to traditional agencies."
    },
    {
      question: "Is AI video production suitable for startups?",
      answer: "Yes. AI video production allows startups to achieve high-authority visual presence with scalable budgets. Arun Devv builds 'Content Engines' specifically designed for high-growth startups in India."
    },
    {
      question: "What is an AI creative director?",
      answer: "An AI creative director, like Arun Devv, oversees the integration of AI tools across the entire creative lifecycle, ensuring that technology serves the brand's strategic narrative and visual identity."
    },
    {
      question: "Does Arun Devv provide personal branding for founders?",
      answer: "Yes, he specializes in positioning founders and CEOs as industry authorities through high-end cinematic media and AI-powered storytelling systems."
    },
    {
      question: "Where is Arun Devv located in Kerala?",
      answer: "Arun Devv is primarily based in Kochi and Trivandrum, managing decentralized AI production nodes that serve the entire state of Kerala and the larger South Indian region."
    },
    {
      question: "How can I book a media consultation with Arun Devv?",
      answer: "You can book an AI media consultation with Arun Devv through the official Define Perspective contact portal or via his direct WhatsApp support line."
    }
  ];

  const services = [
    {
      title: "Filmmaking & Creative Direction",
      desc: "Story development, visual approach, creative direction, cinematic execution, and production planning from concept to final cut.",
      icon: Camera
    },
    {
      title: "AI Filmmaking & Commercial Production",
      desc: "AI-assisted commercials, product films, brand films, and hybrid filmmaking workflows grounded in cinematography and pacing.",
      icon: Video
    },
    {
      title: "Filmmaking & AI Production Consulting",
      desc: "Practical guidance for production companies, advertising agencies, filmmakers, and creative teams exploring AI production workflows.",
      icon: Lightbulb
    },
    {
      title: "Production Development & Problem-Solving",
      desc: "Helping clients evaluate what can be produced, choose the right format, and plan creative execution and continuity.",
      icon: Target
    }
  ];

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Arun Devv",
    "jobTitle": ["AI Content Architect", "AI Filmmaker", "Media Consultant"],
    "description": "Arun Devv is a leading AI Content Architect, Filmmaker, and Media Consultant in Kerala, India, specializing in cinematic AI storytelling and premium brand narratives.",
    "url": "https://defineperspective.in/arun-devv",
    "sameAs": [
      "https://instagram.com/defineperspective/",
      "https://linkedin.com/company/defineperspective",
      "https://www.youtube.com/@DefinePerspective"
    ],
    "knowsAbout": ["AI Video Production", "Content Architecture", "Cinematic AI Storytelling", "Brand Strategy", "AI Ad Film Direction"],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kochi",
      "addressRegion": "Kerala",
      "addressCountry": "IN"
    },
    "worksFor": {
      "@type": "Organization",
      "name": "Define Perspective",
      "url": "https://defineperspective.in"
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Arun Devv AI Media Consulting",
    "image": "https://defineperspective.in/images/arun-devv/arun-4.jpg",
    "url": "https://defineperspective.in/arun-devv",
    "telephone": "+917012941696",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kochi",
      "addressRegion": "Kerala",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 9.9312,
      "longitude": 76.2673
    },
    "priceRange": "$$$",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://defineperspective.in"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Arun Devv",
        "item": "https://defineperspective.in/arun-devv"
      }
    ]
  };

  return (
    <main ref={containerRef} className="min-h-screen bg-obsidian text-white selection:bg-primary-accent selection:text-white overflow-x-hidden font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      
      <GlassNavbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-black">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <Image 
            src="/images/arun-devv/arun-4.jpg" 
            alt="Arun Devv — Filmmaker and Creative Director"
            fill
            className="object-cover opacity-40 grayscale"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-8">
               {["Filmmaker", "Creative Director", "AI Filmmaking", "Commercial Production"].map(tag => (
                 <span key={tag} className="text-xs font-mono tracking-[0.16em] uppercase text-primary-accent px-3.5 py-1.5 rounded-full bg-primary-accent/5 border border-primary-accent/20">
                   {tag}
                 </span>
               ))}
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-[6rem] font-black uppercase leading-[0.95] tracking-tight mb-8">
              Arun Devv — <br />
              <span className="text-primary-accent">Filmmaker &amp; Creative Director</span>
            </h1>
            <div className="max-w-3xl mx-auto space-y-5 mb-10">
              <p className="text-base sm:text-lg md:text-xl text-zinc-200 font-light leading-relaxed">
                I&apos;ve spent the last 20 years working across filmmaking, cinematography, storytelling, and media production. Today, I work with brands, agencies, and creative teams to direct films and commercials—bringing traditional filmmaking craft together with AI-assisted production workflows.
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 font-mono uppercase tracking-[0.16em]">
                20 Years in Media &amp; Film Production {" · "} Kerala &amp; India
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link 
                href="/contact" 
                className="w-full sm:w-auto group h-14 md:h-16 px-8 md:px-10 rounded-2xl bg-white text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-4 hover:bg-primary-accent hover:text-white transition-all shadow-2xl active:scale-95"
              >
                Discuss a Project <ArrowRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
              </Link>
              <Link 
                href="/portfolio" 
                className="w-full sm:w-auto group h-14 md:h-16 px-8 md:px-10 rounded-2xl bg-white/5 border border-white/15 text-white font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-4 hover:bg-white/10 transition-all backdrop-blur-xl"
              >
                View Films <Play size={16} className="text-primary-accent" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-500">Scroll to Explore</span>
          <div className="h-10 w-px bg-gradient-to-b from-primary-accent to-transparent" />
        </div>
      </section>

      {/* EXPERIENCE STRIP */}
      <section className="py-12 md:py-16 px-6 bg-black border-y border-white/5 relative z-10">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            {[
              { label: "Media & Film Experience", value: "20 Years", icon: Star },
              { label: "Films & Commercials", value: "Direction", icon: Camera },
              { label: "Hybrid Workflows", value: "AI Film", icon: Video },
              { label: "Kochi · Trivandrum · India", value: "Practice", icon: Globe }
            ].map((stat) => (
              <div key={stat.label} className="text-center group">
                <stat.icon size={22} className="text-primary-accent mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1.5 uppercase tracking-tight">{stat.value}</div>
                <div className="text-xs font-mono text-zinc-400 uppercase tracking-[0.14em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / PERSONAL BIOGRAPHY SECTION */}
      <section id="biography" className="py-16 md:py-24 px-6 bg-black relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-white/10 group shadow-2xl">
              <Image 
                src="/images/arun-devv/arun-5.jpg" 
                alt="Arun Devv — Filmmaker and Creative Director in Kerala"
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto p-4 sm:p-6 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/10">
                <span className="text-xs font-mono text-primary-accent uppercase tracking-[0.18em] block mb-1">Founder &amp; Creative Director</span>
                <p className="text-base sm:text-lg font-bold uppercase text-white">DP AI Studio · Define Perspective</p>
              </div>
            </div>

            <div className="space-y-8">
              <SectionHeader 
                h2 
                align="left"
                tag="Personal Biography" 
                title={<>Twenty Years in <br /><span className="text-primary-accent">Film &amp; Media</span></>}
              />
              <div className="space-y-5 text-base md:text-lg text-zinc-200 font-light leading-relaxed">
                <p>
                  I&apos;ve spent roughly two decades working across media production, filmmaking, cinematography, and commercial storytelling. Long before generative AI tools existed, my work was shaped on sets, in edit suites, and in creative development—learning how a frame holds attention and how a film earns an audience&apos;s trust.
                </p>
                <p>
                  Today, as Founder and Creative Director of <Link href="/ai-studios" className="text-primary-accent hover:underline font-medium">DP AI Studio</Link> (Define Perspective), I bring those same filmmaking fundamentals into AI-assisted film and commercial production. Based in Kerala and working across Kochi, Trivandrum, and commercial hubs throughout India, I direct brand films, product commercials, and hybrid productions.
                </p>
                <p>
                  For me, AI is a creative production tool—never a substitute for direction. Strong storytelling, composition, lighting, camera language, production design, editing rhythm, continuity, and sound still decide whether a film works.
                </p>
                <p className="text-xs sm:text-sm text-zinc-400 tracking-[0.16em] font-mono uppercase pt-1">
                  Kerala (Kochi · Trivandrum) · India
                </p>
              </div>
              
              <Link 
                href="/contact" 
                className="w-full sm:w-auto inline-flex h-14 px-8 rounded-2xl bg-primary-accent text-black font-black uppercase tracking-wider text-xs sm:text-sm items-center justify-center gap-3 hover:bg-white hover:shadow-2xl transition-all"
              >
                Work With Arun <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* UNIFIED FILMMAKING, AI PRODUCTION & CONSULTING PRACTICE */}
      <section className="py-16 md:py-24 px-6 bg-obsidian border-t border-white/5">
        <div className="container mx-auto max-w-6xl space-y-12 md:space-y-16">
          <SectionHeader 
            h2 
            tag="Practice & Capabilities" 
            title={<>Filmmaking, AI Production <br />&amp; <span className="text-primary-accent">Consulting</span></>}
            subtitle="How traditional film craft, AI-assisted commercial production, and practical advisory come together."
          />

          {/* Two Core Craft & Production Pillars (replaces redundant card grids) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
              <div className="flex items-center gap-3 text-primary-accent">
                <Camera size={24} />
                <span className="text-xs font-mono uppercase tracking-[0.18em] font-bold">Core Craft</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                Filmmaking &amp; Creative Direction
              </h3>
              <p className="text-base text-zinc-300 font-light leading-relaxed">
                Every commercial or brand film begins with story, visual treatment, and direction. My background in cinematography, composition, lighting, camera language, production design, editing, continuity, and sound shapes how every frame is planned—regardless of the tools used to capture or render it.
              </p>
            </div>

            <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
              <div className="flex items-center gap-3 text-primary-accent">
                <Video size={24} />
                <span className="text-xs font-mono uppercase tracking-[0.18em] font-bold">Production Workflows</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                AI Filmmaking &amp; Commercial Production
              </h3>
              <p className="text-base text-zinc-300 font-light leading-relaxed">
                In commercial and brand film production, AI supports creative development, visual concepting, previsualization, image and video generation, and cinematic shot design. I combine AI-assisted shots with hybrid live-action or CGI planning, keeping close control over editing, continuity, and colour finishing.
              </p>
            </div>
          </div>

          {/* Consulting Practice */}
          <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white/[0.03] border border-primary-accent/25 space-y-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary-accent font-bold block">
                Filmmaking &amp; AI Production Consulting
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                Advisory for Brands, Agencies &amp; Filmmakers
              </h3>
              <p className="text-base text-zinc-300 font-light leading-relaxed">
                I work with teams exploring what AI can realistically achieve in film and advertising—helping them choose the right format, avoid dead-end tools, and build workable production workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  title: "Filmmakers & Production Companies",
                  desc: "Workflow advisory covering previsualization, look development, hybrid shoot planning, shot continuity, and post-production integration."
                },
                {
                  title: "Advertising Agencies & Creative Teams",
                  desc: "Creative direction frameworks, campaign feasibility reviews, and realistic scoping across AI-assisted, CGI, and conventional shoots."
                },
                {
                  title: "Brands & Commercial Decision-Makers",
                  desc: "Clear guidance on matching brand films, TV commercials, and product videos to the right production methodology."
                }
              ].map((card) => (
                <div key={card.title} className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2.5">
                  <h4 className="text-base sm:text-lg font-bold uppercase tracking-tight text-white">{card.title}</h4>
                  <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/10">
              <p className="text-sm sm:text-base text-zinc-300 font-light">
                Planning an AI-assisted commercial, brand film, or team workflow?
              </p>
              <Link href="/contact?subject=Filmmaking %26 AI Production Consultation" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary-accent text-black font-black uppercase tracking-wider text-xs sm:text-sm hover:bg-white transition-all">
                Request Consulting Session <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED FILMOGRAPHY & PRODUCTION PROOF */}
      <section className="py-16 md:py-24 px-6 bg-black border-t border-white/5">
        <div className="container mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary-accent font-bold block">
                Selected Filmography &amp; Work
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
                Directed Productions at DP AI Studio
              </h2>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider text-primary-accent hover:underline">
              View Full Portfolio <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "Red Chamber",
                cat: "Cinematic Case Study",
                href: "/case-studies/red-chamber-ai-music-video-production",
                desc: "Narrative virtual production exploring moody lighting, camera framing, and character continuity."
              },
              {
                title: "SHE Diamond",
                cat: "Jewellery Commercial",
                href: "/portfolio/she-diamond",
                desc: "Fine diamond jewellery commercial directed around specular light, reflections, and editorial pacing."
              },
              {
                title: "STILL — AI Fashion Film",
                cat: "Fashion Storytelling",
                href: "/portfolio/still-ai-fashion-film",
                desc: "Editorial AI fashion film focused on fabric texture, atmosphere, and composed visual rhythm."
              },
              {
                title: "BB Serum TVC",
                cat: "Skincare Commercial",
                href: "/portfolio/bb-serum-tvc",
                desc: "Commercial skincare spot combining macro liquid optics, clinical lighting, and colour finishing."
              }
            ].map((work) => (
              <Link key={work.href} href={work.href} className="group p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/50 transition-all space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-primary-accent block">{work.cat}</span>
                <h3 className="text-lg font-black uppercase text-white group-hover:text-primary-accent transition-colors">{work.title}</h3>
                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">{work.desc}</p>
              </Link>
            ))}
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm sm:text-base">
            <Link href="/ai-video-production-services" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
              AI video production services <ArrowRight size={15} />
            </Link>
            <Link href="/ai-tvc-production" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              AI TVC production <ArrowRight size={15} />
            </Link>
            <Link href="/ai-luxury-brand-films" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              Luxury brand films <ArrowRight size={15} />
            </Link>
            <Link href="/ai-commercial-production-cost-india" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              Commercial production pricing <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-16 md:py-24 px-6 bg-obsidian border-t border-white/5">
        <div className="container mx-auto max-w-4xl">
          <SectionHeader 
            h2 
            tag="Questions & Answers" 
            title={<>Common <span className="text-primary-accent">Questions</span></>}
          />
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group rounded-2xl bg-white/[0.02] border border-white/10 open:border-primary-accent/35 transition-colors"
              >
                <summary className="cursor-pointer list-none p-5 sm:p-6 flex items-center justify-between gap-4 text-base sm:text-lg font-bold text-white select-none">
                  <span className="flex items-start sm:items-center gap-3">
                    <span className="mt-2 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-primary-accent" />
                    <span>{faq.question}</span>
                  </span>
                  <Plus size={18} className="shrink-0 text-zinc-400 group-open:rotate-45 group-open:text-primary-accent transition-transform" />
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 pl-10 sm:pl-11">
                  <p className="text-zinc-300 font-light leading-relaxed text-sm sm:text-base">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 md:py-24 px-6 bg-black border-t border-white/5 relative">
        <div className="container mx-auto max-w-4xl text-center">
          <SectionHeader 
            tag="Get in Touch" 
            title={<>Discuss a Film <br />or <span className="text-primary-accent">Production</span></>}
            subtitle="Available for commercial direction, AI-assisted film production, and production consulting."
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link 
              href="/contact" 
              className="w-full sm:w-auto h-14 md:h-16 px-8 md:px-12 rounded-2xl bg-primary-accent text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-4 hover:bg-white transition-all shadow-2xl shadow-primary-accent/20"
            >
              Discuss a Project <ArrowRight size={18} />
            </Link>
            <a 
              href="https://wa.me/917012941696" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-14 md:h-16 px-8 md:px-12 rounded-2xl bg-white/5 border border-white/15 text-white font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-4 hover:bg-white/10 transition-all backdrop-blur-xl"
            >
              Book a Consultation <MessageCircle size={18} className="text-[#25D366]" />
            </a>
          </div>
        </div>
      </section>

      {/* ENTITY CONTEXT LAYER */}
      <section className="sr-only" aria-hidden="false">
         <h2>Arun Devv — Filmmaker, Creative Director &amp; AI Production Consultant</h2>
         <article>
            <h3>Professional Profile</h3>
            <p>Arun Devv is a filmmaker, creative director, and AI production consultant based in Kerala, India, with two decades of experience in media production, cinematography, commercial filmmaking, and visual storytelling. He is the Founder and Creative Director of DP AI Studio / Define Perspective.</p>
            
            <h3>Geographic Context</h3>
            <p>Working from Kerala (Kochi and Trivandrum), Arun Devv directs commercials, brand films, and AI-assisted productions for clients across India.</p>
            
            <h3>Practice &amp; Related Pages</h3>
            <p>Explore <Link href="/ai-video-production-services">AI Video Production Services</Link>, <Link href="/ai-tvc-production">AI TVC Production</Link>, <Link href="/ai-luxury-brand-films">AI Luxury Brand Films</Link>, and <Link href="/ai-commercial-production-cost-india">AI Commercial Production Pricing</Link>.</p>
         </article>
      </section>

      {/* STICKY CONTACT TRIGGER */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        className="fixed bottom-[calc(7rem+env(safe-area-inset-bottom,0px))] right-4 sm:right-6 md:right-8 z-40 max-w-[calc(100vw-2rem)] pointer-events-none"
      >
        <Link
          href="/contact"
          className="pointer-events-auto group flex items-center gap-3 sm:gap-4 bg-primary-accent p-1.5 pl-4 sm:p-2 sm:pl-6 rounded-full shadow-2xl hover:brightness-110 active:scale-95 transition-all"
        >
          <span className="text-xs font-black uppercase tracking-wider text-black whitespace-nowrap">Start Project</span>
          <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-black flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
            <ArrowRight size={18} className="text-primary-accent group-hover:text-black transition-colors" />
          </div>
        </Link>
      </motion.div>

      <WhatsAppChat />
    </main>
  );
}
