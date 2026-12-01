"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Plus, MessageCircle, ArrowRight, Play, Film } from "lucide-react";
import GlassNavbar from "@/components/glass-navbar";
import WhatsAppChat from "@/components/whatsapp-chat";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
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
  const [showAllFaqs, setShowAllFaqs] = useState(false);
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

      {/* SECTION 01 — HERO */}
      <section className="relative min-h-[88vh] flex items-center justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden bg-black">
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black" />
        </motion.div>

        <div className="container mx-auto max-w-4xl px-6 relative z-10 text-center">
          <div className="space-y-6 sm:space-y-8">
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-primary-accent font-bold">
              Filmmaker · Film Director · Creative Director · Kerala &amp; India
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-[5.5rem] font-black uppercase leading-[0.95] tracking-tight text-white">
              Arun Devv — <br />
              <span className="text-primary-accent">Filmmaker &amp; Creative Director</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-zinc-200 font-light leading-relaxed max-w-2xl mx-auto">
              I am a Kerala-based filmmaker, film director and creative director with over 20 years of experience in film, media and visual storytelling. Today, I direct commercial films, brand films and AI-assisted film production across Kerala and India.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto min-h-[48px] h-14 px-8 rounded-2xl bg-white text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 hover:bg-primary-accent hover:text-white transition-all shadow-2xl active:scale-95"
              >
                Discuss a Project <ArrowRight size={18} />
              </Link>
              <Link
                href="/portfolio"
                className="w-full sm:w-auto min-h-[48px] h-14 px-8 rounded-2xl bg-white/5 border border-white/15 text-white font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all backdrop-blur-xl"
              >
                View Films <Play size={16} className="text-primary-accent" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — EXPERIENCE */}
      <section id="biography" className="py-16 md:py-24 px-6 bg-black border-t border-white/5">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="/images/arun-devv/arun-5.jpg"
                alt="Arun Devv — Filmmaker and Creative Director in Kerala"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/10">
                <p className="text-xs font-mono text-primary-accent uppercase tracking-[0.18em] mb-1">
                  Founder &amp; Creative Director
                </p>
                <p className="text-base font-bold text-white">
                  DP AI Studio · Define Perspective
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                h2
                align="left"
                tag="Experience"
                title={<>Twenty Years in <span className="text-primary-accent">Film &amp; Media</span></>}
              />
              <div className="space-y-5 text-base md:text-lg text-zinc-200 font-light leading-relaxed">
                <p>
                  I have spent around two decades working in the media and film industry, learning how ideas are shaped into stories and how those stories are built on set and in the edit room. My background spans film direction, cinematography, visual storytelling, and advertising film production—working closely with crews and collaborators to solve creative and logistical problems.
                </p>
                <p>
                  Over the years, the tools of media production have kept changing. Moving into AI-assisted filmmaking was a natural extension of that curiosity—testing where generative tools genuinely help visual development and commercial video production, and where traditional filmmaking discipline still carries the weight.
                </p>
                <p>
                  Today, as Founder and Creative Director of <Link href="/ai-studios" className="text-primary-accent hover:underline font-medium">DP AI Studio</Link> (Define Perspective), I work from Kerala—across Kochi and Trivandrum—as a commercial film director, AI filmmaker, and film production consultant collaborating across India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — CREATIVE APPROACH */}
      <section className="py-16 md:py-24 px-6 bg-obsidian border-t border-white/5">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                h2
                align="left"
                tag="Creative Approach"
                title={<>How I Approach <span className="text-primary-accent">a Film</span></>}
              />
              <div className="space-y-5 text-base md:text-lg text-zinc-200 font-light leading-relaxed">
                <p>
                  Every film starts long before a camera rolls or a frame is generated. First comes understanding the story clearly and knowing who the film is speaking to. From there, as a cinematic storyteller, the work is about finding the right visual language and camera language—one that fits the subject rather than forcing a style onto it.
                </p>
                <p>
                  In my practice, direction, cinematography, composition, lighting, and production design work together as one connected process. A single frame only matters because of the shot before it and the shot after it.
                </p>
                <p>
                  In the edit, rhythm, sound, and continuity turn separate shots into something an audience can actually feel. Whether a commercial is shot conventionally, built through AI film production, or executed as a hybrid film production, those fundamentals decide if the film holds up.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/images/arun-devv/arun-2.jpg"
                  alt="Arun Devv directing and framing a film production"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <p className="text-xs font-mono uppercase tracking-[0.18em] text-primary-accent font-bold">
                  Connected Craft
                </p>
                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                  Story · Audience · Visual Language · Direction · Cinematography · Composition · Lighting · Production Design · Editing · Sound · Rhythm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — FILMMAKING TODAY */}
      <section className="py-16 md:py-24 px-6 bg-black border-t border-white/5">
        <div className="container mx-auto max-w-5xl space-y-10">
          <SectionHeader
            h2
            align="left"
            tag="Filmmaking Today"
            title={<>Filmmaking, Creative Direction &amp; <span className="text-primary-accent">AI Production</span></>}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-base md:text-lg text-zinc-200 font-light leading-relaxed">
            <div className="space-y-5">
              <p>
                Traditional production and AI-assisted filmmaking do not sit in separate worlds. Depending on the brief, a project may call for conventional live-action shooting, AI-assisted visual development and concepting, generative image and video sequences, or a hybrid workflow that blends both.
              </p>
              <p>
                In commercial production and creative experimentation, AI workflows open up faster ways to test mood, framing, lighting concepts, and visual worlds before committing full production resources—or to create scenes that would otherwise be impractical to shoot.
              </p>
            </div>
            <div className="space-y-5">
              <p>
                Still, software never directs a film on its own. Keeping shots consistent, pacing an edit, shaping light, and knowing when a moment feels honest all depend on human creative direction and production judgment.
              </p>
              <blockquote className="p-6 rounded-2xl bg-white/[0.03] border-l-2 border-primary-accent text-white font-medium leading-relaxed">
                AI is a tool within the creative process. It is not the replacement for storytelling, direction, taste, experience or creative judgment.
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — SELECTED WORK */}
      <section className="py-16 md:py-24 px-6 bg-obsidian border-t border-white/5">
        <div className="container mx-auto max-w-6xl space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeader
              h2
              align="left"
              tag="Selected Work"
              title={<>Directed <span className="text-primary-accent">Productions</span></>}
            />
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-wider text-primary-accent hover:underline shrink-0 mb-2 md:mb-14"
            >
              View Full Portfolio <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {[
              {
                title: "Red Chamber",
                category: "Cinematic Case Study",
                href: "/case-studies/red-chamber-ai-music-video-production",
                image: "/images/casestudy/redchanber/Tunnel_Vision_Shot_2K_202605061827.jpeg",
                alt: "Red Chamber cinematic virtual production frame"
              },
              {
                title: "SHE Diamond",
                category: "Jewellery Commercial",
                href: "/portfolio/she-diamond",
                image: "https://img.youtube.com/vi/ZKsTHF772K0/hqdefault.jpg",
                alt: "SHE Diamond luxury jewellery commercial still"
              },
              {
                title: "BB Serum TVC",
                category: "Skincare Commercial",
                href: "/portfolio/bb-serum-tvc",
                image: "https://img.youtube.com/vi/8TntXDekuE8/hqdefault.jpg",
                alt: "BB Serum TVC skincare commercial still"
              },
              {
                title: "STILL — AI Fashion Film",
                category: "Fashion Storytelling",
                href: "/portfolio/still-ai-fashion-film",
                image: null,
                alt: "STILL — AI Fashion Film"
              }
            ].map((work) => (
              <Link
                key={work.href}
                href={work.href}
                className="group rounded-3xl overflow-hidden bg-black/50 border border-white/10 hover:border-primary-accent/50 transition-all flex flex-col"
              >
                <div className="relative aspect-video w-full bg-zinc-950 overflow-hidden">
                  {work.image ? (
                    <Image
                      src={work.image}
                      alt={work.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-900 via-black to-zinc-950">
                      <Film size={28} className="text-primary-accent" />
                      <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400">
                        Fashion Film
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-primary-accent block mb-1">
                      {work.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black uppercase text-white group-hover:text-primary-accent transition-colors">
                      {work.title}
                    </h3>
                  </div>
                  <ArrowRight size={18} className="text-zinc-400 group-hover:text-primary-accent group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — CURRENT PRACTICE */}
      <section className="py-16 md:py-24 px-6 bg-black border-t border-white/5">
        <div className="container mx-auto max-w-5xl space-y-10">
          <SectionHeader
            h2
            align="left"
            tag="Current Practice"
            title={<>What I <span className="text-primary-accent">Work On</span></>}
            subtitle="Through DP AI Studio and independent direction, my work spans commercial filmmaking, visual development, and production advisory across Kerala and India."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5 border-t border-white/10 pt-8">
            {[
              { name: "Film Direction", detail: "Directing narrative, commercial films, and visual storytelling projects from treatment through final cut." },
              { name: "Creative Direction", detail: "Shaping visual language, camera language, tone, and storytelling across cinematic campaigns." },
              { name: "Advertising & Brand Films", detail: "TV commercials, advertising films, product films, and brand films built for screen impact." },
              { name: "AI-Assisted & Hybrid Film Production", detail: "Directing AI-assisted films, fashion films, and hybrid productions where generative tools serve the story." },
              { name: "Visual Development", detail: "Look development, mood frames, composition studies, and previsualization before production." },
              { name: "Film & Creative Consulting", detail: "Media consulting and film production consulting for teams integrating new tools into real workflows." }
            ].map((item) => (
              <div key={item.name} className="py-3 border-b border-white/10 space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">{item.name}</h3>
                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm sm:text-base">
            <Link href="/ai-video-production-services" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
              AI Video Production Services <ArrowRight size={15} />
            </Link>
            <Link href="/ai-tvc-production" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              AI TVC Production <ArrowRight size={15} />
            </Link>
            <Link href="/ai-luxury-brand-films" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              Luxury Brand Films <ArrowRight size={15} />
            </Link>
            <Link href="/ai-commercial-production-cost-india" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
              Commercial Production Pricing <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 07 — CONSULTING */}
      <section className="py-16 md:py-24 px-6 bg-obsidian border-t border-white/5">
        <div className="container mx-auto max-w-5xl">
          <div className="p-6 sm:p-10 md:p-12 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6">
            <SectionHeader
              h2
              align="left"
              tag="Consulting"
              title={<>Working With Filmmakers, <br />Brands &amp; <span className="text-primary-accent">Creative Teams</span></>}
            />
            <div className="space-y-5 text-base md:text-lg text-zinc-200 font-light leading-relaxed max-w-3xl">
              <p>
                Beyond directing films and commercials, I advise brands, advertising agencies, filmmakers, production companies, and creative teams who are trying to figure out where AI-assisted production fits—and where it does not.
              </p>
              <p>
                Conversations usually focus on practical questions: whether a campaign is better suited to a live shoot, CGI, or a hybrid AI workflow; how to plan previsualization and look development; how to maintain shot continuity; and how creative teams can adopt new tools without losing craft or visual standards.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/contact?subject=Filmmaking %26 AI Production Consultation"
                className="w-full sm:w-auto min-h-[48px] h-14 px-8 rounded-2xl bg-primary-accent text-black font-black uppercase tracking-wider text-xs sm:text-sm inline-flex items-center justify-center gap-3 hover:bg-white transition-all"
              >
                Book a Consultation <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — FAQ */}
      <section className="py-16 md:py-24 px-6 bg-black border-t border-white/5">
        <div className="container mx-auto max-w-4xl">
          <SectionHeader
            h2
            tag="FAQ"
            title={<>Common <span className="text-primary-accent">Questions</span></>}
          />
          {(() => {
            const priorityIndices = [0, 1, 3, 6, 7, 16, 19];
            const displayedFaqs = showAllFaqs
              ? faqs
              : priorityIndices.map((idx) => faqs[idx]).filter(Boolean);

            return (
              <div className="space-y-6">
                <div id="faq-list" className="space-y-3">
                  {displayedFaqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl bg-white/[0.02] border border-white/10 open:border-primary-accent/35 transition-colors"
                    >
                      <summary className="cursor-pointer list-none min-h-[52px] p-5 sm:p-6 flex items-center justify-between gap-4 text-base sm:text-lg font-bold text-white select-none">
                        <span className="flex items-start sm:items-center gap-3">
                          <span className="mt-2 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-primary-accent" />
                          <span>{faq.question}</span>
                        </span>
                        <Plus size={18} className="shrink-0 text-zinc-400 group-open:rotate-45 group-open:text-primary-accent transition-transform" />
                      </summary>
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 pl-10 sm:pl-11">
                        <p className="text-zinc-300 font-light leading-relaxed text-base">{faq.answer}</p>
                      </div>
                    </details>
                  ))}
                </div>

                {faqs.length > priorityIndices.length && (
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      aria-expanded={showAllFaqs}
                      aria-controls="faq-list"
                      onClick={() => setShowAllFaqs((prev) => !prev)}
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3 rounded-2xl bg-white/5 border border-white/15 text-white font-bold uppercase tracking-wider text-xs sm:text-sm hover:border-primary-accent/50 hover:text-primary-accent transition-colors"
                    >
                      {showAllFaqs ? "Show Fewer Questions" : "View All Questions"}
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* SECTION 09 — FINAL CTA */}
      <section className="py-16 md:py-24 px-6 bg-obsidian border-t border-white/5 relative">
        <div className="container mx-auto max-w-3xl text-center">
          <SectionHeader
            h2
            tag="Contact"
            title={<>Let&apos;s Talk About <span className="text-primary-accent">Your Next Film</span></>}
            subtitle="If you have a film, commercial, creative idea or production challenge in mind, I'd be happy to hear about it."
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto min-h-[48px] h-14 px-10 rounded-2xl bg-primary-accent text-black font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 hover:bg-white transition-all shadow-2xl shadow-primary-accent/20"
            >
              Discuss a Project <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/917012941696"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] h-14 px-8 rounded-2xl bg-white/5 border border-white/15 text-white font-black uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all backdrop-blur-xl"
            >
              WhatsApp <MessageCircle size={18} className="text-[#25D366]" />
            </a>
          </div>
        </div>
      </section>

      {/* ENTITY CONTEXT LAYER */}
      <section className="sr-only" aria-hidden="false">
        <h2>Arun Devv — Filmmaker &amp; Creative Director</h2>
        <article>
          <h3>Professional Profile</h3>
          <p>
            Arun Devv is a filmmaker, creative director, and AI production consultant based in Kerala, India, with over 20 years of experience in film, media, cinematography, and visual storytelling. He is Founder and Creative Director at DP AI Studio / Define Perspective.
          </p>
          <h3>Location &amp; Practice</h3>
          <p>
            Based in Kerala (Kochi and Trivandrum), Arun Devv works on commercial film production, AI-assisted filmmaking, creative direction, and production consulting across India.
          </p>
        </article>
      </section>

      <WhatsAppChat />
    </main>
  );
}
