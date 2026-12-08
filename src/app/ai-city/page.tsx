import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Compass, Film, Cpu, Globe2, Mail } from "lucide-react";
import GlassNavbar from "@/components/glass-navbar";
import CityHeroVideo from "@/components/ai-city/CityHeroVideo";
import {
  HeadquartersSpacesShowcase,
  DepartmentsGrid,
  VirtualGuidesShowcase,
} from "@/components/ai-city/HeadquartersExplorer";
import {
  HERO_MEDIA_SLOT,
  ARCHITECTURAL_GALLERY,
  FEATURED_PROJECTS,
  FUTURE_CITY_HORIZONS,
} from "@/data/ai-city/world-manifest";

export const metadata: Metadata = {
  title: "DP AI City | Virtual World & DP AI Corp Headquarters — Define Perspective",
  description:
    "Explore DP AI Corp, the virtual corporate headquarters of DP AI Studio — Define Perspective inside DP AI City. Discover our six creative departments, films, and studio capabilities.",
  alternates: {
    canonical: "https://defineperspective.in/ai-city",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "DP AI City | Virtual World & DP AI Corp Headquarters",
    description:
      "Visit DP AI Corp inside DP AI City: contemporary tropical corporate headquarters, six creative departments, and commercial AI film showcases.",
    url: "https://defineperspective.in/ai-city",
    type: "website",
  },
};

export default function DpAiCityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "DP AI City & DP AI Corp Virtual Headquarters",
    url: "https://defineperspective.in/ai-city",
    description:
      "DP AI Corp is the virtual corporate headquarters of DP AI Studio — Define Perspective within DP AI City.",
    isPartOf: {
      "@id": "https://defineperspective.in/#organization",
    },
  };

  return (
    <div className="min-h-screen bg-[#0b0d0c] text-stone-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <GlassNavbar />

      <main>
        {/* 1. CINEMATIC HERO */}
        <section
          aria-labelledby="ai-city-hero-heading"
          className="relative min-h-[82vh] flex items-end pt-28 pb-16 sm:pb-24 px-6 md:px-12 overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <CityHeroVideo
              videoSrc={HERO_MEDIA_SLOT.videoTargetPath}
              posterSrc={HERO_MEDIA_SLOT.targetPath}
              posterAlt={HERO_MEDIA_SLOT.alt}
              videoReady={HERO_MEDIA_SLOT.videoReady}
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-black/55 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-amber-300 backdrop-blur-md">
              <Building2 className="h-3.5 w-3.5" />
              <span>DP AI City // Central Headquarters</span>
            </div>
            <h1
              id="ai-city-hero-heading"
              className="max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.05]"
            >
              DP AI Corp — The Virtual Headquarters of Define Perspective
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-stone-300 leading-relaxed">
              Set within the tropical landscape of DP AI City, DP AI Corp brings together our six
              creative and technical divisions, completed commercial films, and future brand
              collaborations in one architectural destination.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#explore-headquarters"
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
              >
                <span>Explore Headquarters</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/10"
              >
                <span>Commission a Project</span>
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 md:px-12 divide-y divide-stone-800/80">
          {/* 2. ABOUT DP AI CORP */}
          <section aria-labelledby="about-dp-ai-corp" className="py-20 grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                02 // Ecosystem &amp; Identity
              </p>
              <h2 id="about-dp-ai-corp" className="text-3xl sm:text-4xl font-semibold text-white">
                About DP AI Corp &amp; DP AI City
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-stone-300 text-base leading-relaxed">
              <p>
                <strong className="text-white">DP AI City</strong> is our tropical, nature-integrated
                virtual world—defined by mature greenery, freshwater lakes, open parklands, and
                contemporary stone, timber, and glass architecture.
              </p>
              <p>
                At its center stands <strong className="text-white">DP AI Corp</strong>, the
                virtual corporate headquarters from which{" "}
                <strong className="text-white">DP AI Studio — Define Perspective</strong> operates.
                It organizes our filmmaking, commercial advertising, creative development, and AI
                technology operations into a transparent, navigable corporate destination.
              </p>
            </div>
          </section>

          {/* 3. EXPLORE THE HEADQUARTERS */}
          <section id="explore-headquarters" aria-labelledby="explore-hq-heading" className="py-20 space-y-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                03 // Architectural Campus
              </p>
              <h2 id="explore-hq-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                Explore the Headquarters
              </h2>
              <p className="text-sm sm:text-base text-stone-400">
                Inspect the exterior architecture, tropical campus masterplan, and interior studio
                spaces of DP AI Corp.
              </p>
            </div>
            <HeadquartersSpacesShowcase />

            {/* Architecture, Landscape & Water Features Gallery */}
            <div className="pt-6 space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-stone-400">
                Architecture, Landscape &amp; Water Features
              </p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {ARCHITECTURAL_GALLERY.map((item) => (
                  <figure
                    key={item.id}
                    className="group overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/50"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={item.media.targetPath}
                        alt={item.media.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="p-4 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                        {item.category}
                      </span>
                      <p className="text-sm font-medium text-white">{item.title}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* 4. SIX DEPARTMENTS */}
          <section id="departments" aria-labelledby="departments-heading" className="py-20 space-y-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                04 // Operations &amp; Divisions
              </p>
              <h2 id="departments-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                Six Departments of DP AI Corp
              </h2>
              <p className="text-sm sm:text-base text-stone-400">
                Each division represents an active creative, commercial, or technical discipline
                within DP AI Studio.
              </p>
            </div>
            <DepartmentsGrid />
          </section>

          {/* 5. VIRTUAL GUIDES */}
          <section id="virtual-guides" aria-labelledby="guides-heading" className="py-20 space-y-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                05 // People &amp; AI Characters
              </p>
              <h2 id="guides-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                Virtual Guides &amp; Representatives
              </h2>
              <p className="text-sm sm:text-base text-stone-400">
                Curated AI virtual representatives that orient visitors to our headquarters,
                pipelines, and creative development process.
              </p>
            </div>
            <VirtualGuidesShowcase />
          </section>

          {/* 6. CREATIVE CAPABILITIES */}
          <section aria-labelledby="capabilities-heading" className="py-20 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                  06 // Studio Authority
                </p>
                <h2 id="capabilities-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                  Creative &amp; Commercial Capabilities
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-300 hover:text-amber-200"
              >
                <span>All Studio Services</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "AI TV Commercials",
                  desc: "Broadcast-ready commercials for television, digital, and cinema screens.",
                  href: "/ai-tvc-production",
                },
                {
                  title: "Brand & Luxury Films",
                  desc: "Director-led narrative brand films and high-fashion visual storytelling.",
                  href: "/ai-luxury-brand-films",
                },
                {
                  title: "Product & D2C Ads",
                  desc: "High-converting product commercials and performance social campaigns.",
                  href: "/ai-product-commercials",
                },
                {
                  title: "Regional Production",
                  desc: "Commercial production serving Kerala, Kochi, Trivandrum, India & UAE.",
                  href: "/ai-video-production-company-india",
                },
              ].map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6 transition hover:border-amber-400/50"
                >
                  <Film className="h-5 w-5 text-amber-400 mb-3" />
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-xs text-stone-400 leading-relaxed">{item.desc}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* 7. FILMS & PROJECTS */}
          <section aria-labelledby="projects-heading" className="py-20 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                  07 // Portfolio &amp; Case Studies
                </p>
                <h2 id="projects-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                  Selected Films &amp; Commercial Projects
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-300 hover:text-amber-200"
              >
                <span>Open Full Portfolio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {FEATURED_PROJECTS.map((proj) => (
                <article
                  key={proj.id}
                  className="rounded-3xl border border-stone-800 bg-stone-900/50 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2">
                    <p className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                      {proj.format}
                    </p>
                    <h3 className="text-xl font-semibold text-white">{proj.title}</h3>
                    <p className="text-sm text-stone-300 leading-relaxed">{proj.summary}</p>
                  </div>
                  <Link
                    href={proj.href}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-300 hover:text-amber-200"
                  >
                    <span>{proj.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* 8. TECHNOLOGY & INNOVATION */}
          <section aria-labelledby="technology-heading" className="py-20 grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                08 // Production Engineering
              </p>
              <h2 id="technology-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                Technology &amp; Innovation
              </h2>
            </div>
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Director-Led Generative Pipelines",
                  desc: "Human cinematography, lens selection, and lighting control paired with neural video synthesis.",
                },
                {
                  title: "Visual & Brand Continuity",
                  desc: "Controlled character, product, and colour pipelines across multi-shot commercial narratives.",
                },
                {
                  title: "Hybrid Post & Finishing",
                  desc: "Editorial rhythm, sound design, and broadcast-compliant mastering.",
                },
                {
                  title: "AEO & GEO Authority",
                  desc: "Structured semantic web architecture designed for modern search and answer engines.",
                },
              ].map((tech) => (
                <div
                  key={tech.title}
                  className="rounded-2xl border border-stone-800 bg-stone-900/40 p-5 space-y-2"
                >
                  <Cpu className="h-4 w-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold text-white">{tech.title}</h3>
                  <p className="text-xs text-stone-400 leading-relaxed">{tech.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 9. FUTURE OF DP AI CITY */}
          <section aria-labelledby="future-heading" className="py-20 space-y-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                09 // Roadmap
              </p>
              <h2 id="future-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                Future of DP AI City
              </h2>
              <p className="text-sm sm:text-base text-stone-400">
                Planned future phases expanding DP AI City beyond the central DP AI Corp
                headquarters into curated partner pavilions and screening grounds.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {FUTURE_CITY_HORIZONS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl border border-stone-800 bg-stone-900/40 overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={item.media.targetPath}
                      alt={item.media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-amber-300">
                      <Globe2 className="h-3.5 w-3.5" />
                      {item.phase}
                    </span>
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-stone-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 10. CONTACT & BUSINESS OPPORTUNITIES */}
          <section aria-labelledby="contact-heading" className="py-20">
            <div className="rounded-3xl border border-stone-800 bg-gradient-to-br from-stone-900 via-[#151a17] to-stone-950 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                  10 // Enquiries &amp; Commissions
                </p>
                <h2 id="contact-heading" className="text-3xl sm:text-4xl font-semibold text-white">
                  Work With DP AI Studio
                </h2>
                <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                  Discuss AI commercial production, brand films, agency partnerships, or future DP
                  AI City collaborations directly with our team at Define Perspective.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3.5 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact DP AI Studio</span>
                </Link>
                <Link
                  href="/arun-devv"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-700 px-6 py-3.5 text-sm font-medium text-white transition hover:border-stone-500"
                >
                  <Compass className="h-4 w-4 text-amber-400" />
                  <span>Leadership Profile</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
