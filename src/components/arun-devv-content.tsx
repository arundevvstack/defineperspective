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
    <div className={cn("mb-16 md:mb-24", align === "center" ? "text-center" : "text-left")}>
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-[10px] font-mono tracking-[0.4em] uppercase text-primary-accent mb-6 block font-bold"
      >
        {tag}
      </motion.span>
      <TitleTag className="text-4xl md:text-6xl lg:text-[6rem] font-black text-white uppercase leading-tight md:leading-[0.85] tracking-tighter">
        {title}
      </TitleTag>
      {subtitle && (
        <p className={cn(
          "mt-8 text-zinc-400 font-normal text-sm md:text-lg max-w-3xl leading-relaxed uppercase tracking-widest",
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
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
               {["Filmmaker", "Creative Director", "AI Filmmaking", "Commercial Production"].map(tag => (
                 <span key={tag} className="text-[9px] md:text-[10px] font-mono tracking-[0.28em] uppercase text-primary-accent px-4 py-2 rounded-full bg-primary-accent/5 border border-primary-accent/15">
                   {tag}
                 </span>
               ))}
            </div>
            
            <h1 className="text-4xl md:text-7xl lg:text-[6.5rem] font-black uppercase leading-[0.9] tracking-tighter mb-10">
              Arun Devv — <br />
              <span className="text-primary-accent">Filmmaker &amp; Creative Director</span>
            </h1>
            <div className="max-w-3xl mx-auto space-y-6 mb-12">
              <p className="text-base md:text-xl text-zinc-300 font-light leading-relaxed">
                I&apos;ve spent the last 20 years working across filmmaking, cinematography, storytelling, and media production. Today, I work with brands, agencies, and creative teams to direct films and commercials—bringing traditional filmmaking craft together with AI-assisted production workflows.
              </p>
              <p className="text-xs md:text-sm text-zinc-400 font-mono uppercase tracking-[0.2em]">
                20 Years in Media &amp; Film Production {" · "} Kerala &amp; India
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link 
                href="/contact" 
                className="group h-16 md:h-20 px-10 md:px-12 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-5 hover:bg-primary-accent hover:text-white transition-all shadow-2xl active:scale-95"
              >
                Discuss a Project <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link 
                href="/portfolio" 
                className="group h-16 md:h-20 px-10 md:px-12 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-xs flex items-center justify-center gap-5 hover:bg-white/10 transition-all backdrop-blur-xl"
              >
                View Films <Play size={18} className="text-primary-accent" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-4"
        >
          <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-zinc-500">Scroll to Explore</span>
          <div className="h-12 w-px bg-gradient-to-b from-primary-accent to-transparent" />
        </motion.div>
      </section>

      {/* EXPERIENCE STRIP */}
      <section className="py-20 md:py-28 px-6 bg-black border-y border-white/5 relative z-10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
            {[
              { label: "Media & Film Experience", value: "20 Years", icon: Star },
              { label: "Films & Commercials", value: "Direction", icon: Camera },
              { label: "Hybrid Workflows", value: "AI Film", icon: Video },
              { label: "Kerala & India", value: "Practice", icon: Globe }
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <stat.icon size={24} className="text-primary-accent mx-auto mb-5 group-hover:scale-110 transition-transform" />
                <div className="text-3xl md:text-5xl font-black text-white mb-2 uppercase tracking-tighter">{stat.value}</div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.25em]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / PERSONAL BIOGRAPHY SECTION */}
      <section id="biography" className="py-24 md:py-40 px-6 bg-black relative overflow-hidden">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 group shadow-2xl"
            >
              <Image 
                src="/images/arun-devv/arun-5.jpg" 
                alt="Arun Devv — Filmmaker and Creative Director in Kerala"
                fill
                className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8 right-8 sm:right-auto p-6 rounded-3xl bg-black/70 backdrop-blur-xl border border-white/10">
                <span className="text-[10px] font-mono text-primary-accent uppercase tracking-[0.3em] block mb-1">Founder &amp; Creative Director</span>
                <h3 className="text-lg font-bold uppercase text-white">DP AI Studio · Define Perspective</h3>
              </div>
            </motion.div>

            <div className="space-y-10">
              <SectionHeader 
                h2 
                align="left"
                tag="Personal Biography" 
                title={<>Twenty Years in <br /><span className="text-primary-accent">Film &amp; Media</span></>}
              />
              <div className="space-y-6 text-base md:text-lg text-zinc-300 font-light leading-relaxed">
                <p>
                  I&apos;ve spent roughly two decades working across media production, filmmaking, cinematography, and commercial storytelling. Long before generative AI tools existed, my work was shaped on sets, in edit suites, and in creative development—learning how a frame holds attention and how a film earns an audience&apos;s trust.
                </p>
                <p>
                  Today, as Founder and Creative Director of <Link href="/ai-studios" className="text-primary-accent hover:underline font-medium">DP AI Studio</Link> (Define Perspective), I bring those same filmmaking fundamentals into AI-assisted film and commercial production. Based in Kerala and working across Kochi, Trivandrum, and commercial hubs throughout India, I direct brand films, product commercials, and hybrid productions.
                </p>
                <p>
                  For me, AI is a production tool—not a shortcut around direction. Strong storytelling, composition, lighting, camera language, production design, editing rhythm, continuity, and sound still decide whether a film works.
                </p>
                <p className="text-xs text-zinc-500 tracking-[0.25em] font-mono uppercase">
                  Kerala (Kochi · Trivandrum) · India
                </p>
              </div>
              
              <Link 
                href="/contact" 
                className="inline-flex h-16 px-10 rounded-2xl bg-primary-accent text-black font-black uppercase tracking-widest text-xs items-center gap-4 hover:bg-white hover:shadow-2xl transition-all"
              >
                Work With Arun <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES & CONSULTING OVERVIEW */}
      <section className="py-24 md:py-36 px-6 bg-obsidian border-t border-white/5 relative">
        <div className="container mx-auto">
          <SectionHeader 
            h2 
            tag="Practice & Services" 
            title={<>Filmmaking, Direction &amp; <br /><span className="text-primary-accent">AI Production</span></>}
            subtitle="Practical creative direction, commercial filmmaking, and production consulting across conventional and AI-assisted workflows."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-8 md:p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/10 hover:border-primary-accent/30 transition-all group hover:bg-white/[0.04]"
              >
                <service.icon size={28} className="text-primary-accent mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl md:text-2xl font-black uppercase text-white mb-3 tracking-tight">{service.title}</h3>
                <p className="text-sm md:text-base text-zinc-300 font-light leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AEO & GEO PRACTICE GUIDE */}
      <section className="py-24 md:py-36 px-6 bg-black border-t border-white/5">
         <div className="container mx-auto max-w-6xl">
            <SectionHeader 
              h2 
              tag="How I Work" 
              title={<>Craft, Workflows &amp; <br /><span className="text-primary-accent">Production Focus</span></>}
              subtitle="Clear answers on what I direct, how AI fits into real filmmaking, and how teams work with me."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
               {[
                 {
                   title: "Who Arun Devv Is & Where He Works",
                   desc: "Arun Devv is a filmmaker, creative director, and AI production consultant based in Kerala, India, with two decades of experience in media and visual storytelling. Through DP AI Studio in Kochi and Trivandrum, he works with clients across Kerala and India."
                 },
                 {
                   title: "Filmmaking Craft Inside AI Workflows",
                   desc: "AI-generated shots only hold up on screen when guided by real filmmaking discipline—cinematography, lighting direction, lens choice, composition, camera language, production design, editing, shot continuity, and sound design."
                 },
                 {
                   title: "Commercial & Brand Film Production",
                   desc: "From AI-assisted commercials and TVCs to product demos and luxury brand films, projects are scoped around what serves the story and visual standard best—combining live action, CGI, or generative AI workflows where appropriate."
                 },
                 {
                   title: "AI Production Consulting in Practice",
                   desc: "Consulting helps production companies, advertising agencies, filmmakers, and brand teams assess feasibility, choose reliable tools, solve continuity challenges, and build practical hybrid production pipelines without guesswork."
                 }
               ].map((item, i) => (
                 <motion.div
                   key={item.title}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.05 }}
                   className="space-y-4 p-8 md:p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/10 hover:border-primary-accent/25 transition-all"
                 >
                    <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-tight">
                       {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-zinc-300 font-light leading-relaxed">
                       {item.desc}
                    </p>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* WHY TEAMS WORK WITH ARUN DEVV */}
      <section className="py-24 md:py-36 px-6 bg-obsidian border-y border-white/5">
        <div className="container mx-auto">
          <SectionHeader 
            h2 
            tag="Creative Principles" 
            title={<>What Guides <br />Every <span className="text-primary-accent">Production</span></>}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { t: "Story & Direction First", d: "Every film begins with a clear idea, visual treatment, and narrative purpose before any tool is selected.", i: Target },
              { t: "Cinematography & Craft", d: "Attention to framing, lighting, camera language, pacing, and sound—even in AI-assisted sequences.", i: Camera },
              { t: "Honest Workflow Choices", d: "Recommending conventional shoots, CGI, or AI-assisted production based on what the brief genuinely requires.", i: Cpu },
              { t: "Continuity & Finishing", d: "Careful shot consistency, editing rhythm, and colour finishing so commercial films hold together.", i: Video },
              { t: "Practical Advisory", d: "Hands-on consulting for agencies, production houses, and founders navigating emerging AI workflows.", i: Lightbulb },
              { t: "Grounded in Real Work", d: "Methods tested on actual commercials, fashion films, and product spots directed at DP AI Studio.", i: CheckCircle2 }
            ].map((item, i) => (
              <motion.div
                key={item.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="p-8 md:p-10 rounded-[2.5rem] bg-black/40 border border-white/10 hover:border-primary-accent/25 transition-all"
              >
                <item.i size={26} className="text-primary-accent mb-6" />
                <h3 className="text-lg md:text-xl font-bold uppercase text-white mb-3 tracking-tight">{item.t}</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">{item.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHASE 2.8: FILMMAKING & AI PRODUCTION CONSULTANT (ADDITIVE AUTHORITY & CONSULTING) */}
      <section className="py-20 md:py-28 px-6 bg-obsidian border-t border-white/5">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="p-8 md:p-12 rounded-[2.5rem] bg-white/[0.03] border border-primary-accent/25 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent font-bold block">
                Filmmaker, Creative Director &amp; Filmmaking and AI Production Consultant
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
                Where Traditional Filmmaking Meets <span className="text-primary-accent italic">AI Production</span>
              </h2>
              <p className="text-xs md:text-sm font-mono uppercase tracking-wider text-zinc-400 pt-1">
                Founder &amp; Creative Director at DP AI Studio {" · "} Filmmaker &amp; AI Production Consultant
              </p>
            </div>
            <div className="space-y-4 text-sm md:text-base text-zinc-300 font-light leading-relaxed max-w-4xl">
              <p>
                I&apos;ve spent around two decades working in the media industry, learning how stories are developed, films are made, and ideas are brought to life through visuals. My work has grown from traditional media and film production into cinematic storytelling, commercial filmmaking and AI-powered production. Today, I work with AI as another creative tool in filmmaking—not as a replacement for the thinking, direction and craft behind a film.
              </p>
              <p>
                At <Link href="/ai-studios" className="text-primary-accent hover:underline font-medium">DP AI Studio</Link>, I explore and produce AI-powered films, commercials, brand stories and cinematic visual projects. My approach is rooted in the fundamentals I have always valued in filmmaking: a strong idea, storytelling, composition, lighting, camera language, art direction, editing, sound and the ability to make an audience feel something.
              </p>
              <p>
                As a Filmmaking and AI Production Consultant, I work with filmmakers, production companies, advertising agencies, creative teams and brands looking to understand where AI fits into their work. That could mean exploring an idea, planning an AI-assisted production, developing a creative workflow, producing a commercial or helping an existing team adapt to new production possibilities.
              </p>
              <p>
                I believe the future of filmmaking isn&apos;t simply about which AI tool we use. It&apos;s about how we use technology with creativity, experience, judgement and an understanding of cinema. My interest lies in bringing these two worlds together—traditional filmmaking and emerging AI technologies—and finding new ways to tell stories.
              </p>
            </div>
          </div>

          {/* Consulting Service Architecture */}
          <div className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent font-bold block">
                Consulting Practice
              </span>
              <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
                Advisory for Filmmakers, Agencies &amp; Brands
              </h2>
              <p className="text-sm md:text-base text-zinc-400 font-light leading-relaxed">
                Helping filmmakers, production companies, advertising agencies, brands and creative teams understand the opportunities, limitations and practical implementation of AI within filmmaking and commercial production.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Filmmakers & Production Companies",
                  desc: "Practical workflow advisory covering pre-visualization, look development, hybrid production planning, continuity control, and post-production integration."
                },
                {
                  title: "Advertising Agencies & Creative Teams",
                  desc: "Creative direction frameworks, campaign feasibility reviews, and realistic scoping across AI-assisted, CGI, and conventional commercial shoots."
                },
                {
                  title: "Brands & Commercial Decision-Makers",
                  desc: "Strategic guidance on matching brand films, luxury campaigns, TVCs, and product commercials to the right production methodology and budget."
                }
              ].map((card) => (
                <div key={card.title} className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-3">
                  <h3 className="text-lg font-bold uppercase tracking-tight text-white">{card.title}</h3>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Filmography & Production Proof */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-[0.28em] text-primary-accent font-bold block">
                  Selected Filmography &amp; Work
                </span>
                <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
                  Directed Productions at DP AI Studio
                </h2>
              </div>
              <Link href="/portfolio" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary-accent hover:underline">
                View Full Portfolio <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
                <Link key={work.href} href={work.href} className="group p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/50 transition-all space-y-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary-accent block">{work.cat}</span>
                  <h3 className="text-base font-black uppercase text-white group-hover:text-primary-accent transition-colors">{work.title}</h3>
                  <p className="text-xs md:text-sm text-zinc-300 font-light leading-relaxed">{work.desc}</p>
                </Link>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
              <div className="flex flex-wrap gap-6">
                <Link href="/ai-video-production-services" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
                  AI video production services <ArrowRight size={14} />
                </Link>
                <Link href="/ai-tvc-production" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                  AI TVC production <ArrowRight size={14} />
                </Link>
                <Link href="/ai-luxury-brand-films" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                  Luxury brand films <ArrowRight size={14} />
                </Link>
                <Link href="/ai-commercial-production-cost-india" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                  Commercial production pricing <ArrowRight size={14} />
                </Link>
              </div>
              <Link href="/contact?subject=Filmmaking %26 AI Production Consultation" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-accent/15 border border-primary-accent text-white font-bold uppercase tracking-wider text-xs hover:bg-primary-accent hover:text-black transition-all">
                Request Consulting Session <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 md:py-40 px-6 bg-obsidian border-t border-white/5">
        <div className="container mx-auto max-w-5xl">
          <SectionHeader 
            h2 
            tag="Knowledge Base" 
            title={<>Common <span className="text-primary-accent">Questions_</span></>}
          />
          <div className="grid grid-cols-1 gap-6">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-10 md:p-12 rounded-[3rem] bg-white/[0.02] border border-white/5"
              >
                <h3 className="text-lg md:text-xl font-bold text-white uppercase mb-4 flex items-center gap-6">
                  <span className="h-2 w-2 rounded-full bg-primary-accent" /> {faq.question}
                </h3>
                <p className="text-zinc-400 font-light leading-relaxed text-sm md:text-base">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-40 px-6 bg-black relative">
        <div className="container mx-auto max-w-5xl text-center">
          <SectionHeader 
            tag="Get in Touch" 
            title={<>Discuss a Film <br />or <span className="text-primary-accent">Production</span></>}
            subtitle="Available for commercial direction, AI-assisted film production, and production consulting."
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10">
            <Link 
              href="/contact" 
              className="h-16 md:h-20 px-10 md:px-14 rounded-2xl bg-primary-accent text-black font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-4 hover:scale-105 transition-all shadow-2xl shadow-primary-accent/20"
            >
              Discuss a Project <ArrowRight size={20} />
            </Link>
            <a 
              href="https://wa.me/917012941696" 
              target="_blank"
              rel="noopener noreferrer"
              className="h-16 md:h-20 px-10 md:px-14 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-4 hover:bg-white/10 transition-all backdrop-blur-xl"
            >
              Book a Consultation <MessageCircle size={20} className="text-[#25D366]" />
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
          <span className="text-[10px] font-black uppercase tracking-widest text-black whitespace-nowrap">Start Project</span>
          <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-black flex items-center justify-center shrink-0 group-hover:bg-white transition-colors">
            <ArrowRight size={18} className="text-primary-accent group-hover:text-black transition-colors" />
          </div>
        </Link>
      </motion.div>

      <WhatsAppChat />
    </main>
  );
}
