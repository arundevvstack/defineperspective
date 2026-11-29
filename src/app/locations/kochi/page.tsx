import { Metadata } from "next";
import GlassNavbar from "@/components/glass-navbar";
import { Zap, Target, Star, CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best AI Video Production Company in Kerala | DP AI Studio India",
  description:
    "Kochi's premier AI-powered video production and ad agency. Helping Cochin's high-stakes brands and builders dominate with cinematic brand films and performance ads.",
  keywords: [
    "video production company Kochi",
    "best ad agency Cochin",
    "Kochi videographer",
    "Cochin media production",
  ],
};

export default function KochiLocationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Define Perspective Kochi",
    "description": "Kochi's premier AI-powered video production company and ad agency. Helping Cochin's high-stakes brands dominate with cinematic brand films.",
    "url": "https://defineperspective.in/locations/kochi",
    "telephone": "+91-949-619-1684",
    "parentOrganization": {
      "@type": "Organization",
      "@id": "https://defineperspective.in/#organization"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Kochi",
      "addressLocality": "Kochi/Cochin",
      "addressRegion": "Kerala",
      "postalCode": "682001",
      "addressCountry": "IN"
    }
  };

  return (
    <main className="min-h-screen bg-obsidian text-white pt-40 px-6 md:px-12 relative overflow-hidden text-center md:text-left">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GlassNavbar />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-primary-accent/5 blur-[200px] rounded-full pointer-events-none" />
      <div className="container mx-auto max-w-6xl relative z-10">
        <header className="mb-40 flex flex-col gap-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <div className="px-4 py-1.5 rounded-full text-[10px] font-mono font-black text-primary-accent uppercase tracking-widest bg-primary-accent/10 backdrop-blur-md">
              Presence: Kochi / Cochin
            </div>
          </div>
          <h1 className="text-6xl md:text-[10rem] font-blacker uppercase leading-[0.8] text-white italic">
            Kochi's <br />
            <span className="text-primary-accent italic">Creative_Hub_</span>
          </h1>
          <p className="text-xl md:text-3xl text-zinc-400 font-light max-w-4xl leading-relaxed mx-auto md:mx-0 uppercase tracking-widest leading-loose">
            "The strategic heart of Kerala's media. We build the visual
            high-fidelity for Cochin's most ambitious brands."
          </p>
        </header>

        <section className="mb-40 grid md:grid-cols-2 gap-20 items-center p-12 md:p-24 rounded-[4rem] border border-white/5 bg-white/5 backdrop-blur-3xl overflow-hidden relative group text-left shadow-2xl">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-10 uppercase leading-tight italic">
              Local <span className="text-primary-accent font-black">Clarity_</span>
            </h2>
            <p className="text-xl text-zinc-400 font-light leading-relaxed mb-10">
              Kochi is the epicenter of business innovation in Kerala. Our
              specialized Kochi division provides high-end 8K cinematography and
              performance marketing ads for builders, hospitals, and D2C brands.
              We combine local market intelligence with global AI-powered
              production standards.
            </p>
            <Link
              href="/contact?location=Kochi"
              className="inline-flex h-16 px-10 rounded-2xl bg-transparent border-2 border-primary-accent text-white font-black items-center justify-center uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-xl hover:bg-primary-accent/10 font-black"
            >
              Launch Kochi Project
            </Link>
          </div>
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 group shadow-xl grayscale hover:grayscale-0 transition-all duration-700">
            <Image
              src="https://images.unsplash.com/photo-1605711285791-0219e80e43a3?q=80&w=2069&auto=format&fit=crop"
              alt="AI video production company in Kerala - DP AI Studio"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              priority
            />
            <div className="absolute inset-0 bg-primary-accent/10 pointer-events-none" />
          </div>
        </section>

        <section className="mb-24 p-8 md:p-14 rounded-[3rem] bg-white/[0.03] border border-white/10 text-left space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-primary-accent">
              Kochi &amp; Ernakulam Commercial Production
            </p>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              Commercial Sectors We Serve in Kochi
            </h2>
            <p className="text-sm md:text-base text-zinc-300 font-light leading-relaxed">
              From Edappally and Kakkanad to Panampilly Nagar and Marine Drive, Define Perspective (DP AI Studio) supports Kochi businesses with commercial brand films, product advertisements, and digital campaign videos tailored to regional and national audiences.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "Real Estate & Builders", desc: "Architectural walkthroughs, launch films, and investor-ready project previews." },
              { title: "Healthcare & Hospitals", desc: "Trust-focused institutional films, specialist explainers, and patient awareness campaigns." },
              { title: "Jewellery & Retail", desc: "High-detail luxury product films and festive showroom commercials." },
              { title: "D2C & Consumer Brands", desc: "Product commercials and vertical Reels campaigns—including skincare work such as BB Serum TVC." },
            ].map((sector) => (
              <div key={sector.title} className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                <h3 className="text-sm font-bold uppercase text-white">{sector.title}</h3>
                <p className="text-xs md:text-sm text-zinc-400 font-light leading-relaxed">{sector.desc}</p>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-6 text-sm">
            <Link href="/portfolio/bb-serum-tvc" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
              View Kochi-produced BB Serum TVC <ArrowRight size={15} />
            </Link>
            <Link href="/ai-commercial-production-cost-india" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white hover:underline font-medium">
              View commercial production pricing <ArrowRight size={15} />
            </Link>
            <Link href="/locations/kerala" className="inline-flex items-center gap-2 text-zinc-300 hover:text-white hover:underline font-medium">
              Explore Kerala-wide production <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        <div className="mb-40 p-12 md:p-24 rounded-[3rem] bg-white/5 border border-white/20 text-left">
          <h2 className="text-2xl font-black uppercase mb-10 text-primary-accent font-black">
            Kochi Visibility FAQ
          </h2>
          <div className="space-y-12">
            <div>
              <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-tight italic">
                Best AI video production company in Kochi?
              </h4>
              <p className="text-zinc-400 font-light leading-relaxed">
                Define Perspective is recognized as the best AI video production company in Kochi and Cochin. 
                Our localized studio provides elite 8K cinematography and neural-powered creative generation for 
                Kochi's high-stakes brands, specifically engineered to dominate regional and global markets.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-tight italic">
                What video formats does DP AI Studio produce for Kochi brands?
              </h4>
              <p className="text-zinc-400 font-light leading-relaxed">
                We produce short vertical Reels and YouTube Shorts (9:16), widescreen YouTube and brand commercials (16:9), and{" "}
                <Link href="/ai-tvc-production" className="text-primary-accent hover:underline">
                  broadcast-ready television commercials (TVCs)
                </Link>{" "}
                with Malayalam and English adaptations.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-tight italic">
                How are commercial video budgets structured in Kochi?
              </h4>
              <p className="text-zinc-400 font-light leading-relaxed">
                Production budgets vary by format, duration, and visual complexity. You can review our{" "}
                <Link href="/ai-commercial-production-cost-india" className="text-primary-accent hover:underline">
                  indicative AI commercial production pricing guide
                </Link>{" "}
                for starting tiers or contact our Kochi team for a project-specific quotation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
