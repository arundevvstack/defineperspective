import GlassNavbar from "@/components/glass-navbar";
import Link from "next/link";
import { ArrowRight, Sparkles, Building2, Globe } from "lucide-react";

export const metadata = {
  title: "Best AI Video Production Company in Kerala | DP AI Studio India",
  description: "Simplifying complex ideas through visual intelligence. Connect with Define Perspective, the leading AI video production company in Kerala and India. Professional film, ad, and video services in Kochi, Trivandrum & UAE.",
  alternates: {
    canonical: "https://defineperspective.in/services/explainer-video"
  }
};

export default function DynamicServicePage() {
  return (
    <main className="min-h-screen bg-obsidian text-white relative overflow-hidden selection:bg-primary-accent selection:text-white">
      <div className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      <GlassNavbar />
      
      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 md:px-12 relative z-10 border-b border-white/5">
         <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary-accent/10 blur-[200px] rounded-full pointer-events-none" />
         <div className="container mx-auto max-w-7xl">
            <div className="flex items-center gap-4 mb-10">
               <Sparkles size={16} className="text-primary-accent" />
               <h2 className="text-[10px] md:text-xs font-mono tracking-[0.5em] uppercase text-zinc-400 font-bold">Service Definition</h2>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-black uppercase tracking-tighter leading-[0.85] mb-12">
               Explainer & Educational <br /><span className="text-primary-accent italic">Overview_</span>
            </h1>
            
            <p className="text-xl md:text-3xl text-zinc-400 font-light leading-relaxed max-w-3xl uppercase tracking-tighter mb-16">
               Simplifying complex ideas through visual intelligence.
            </p>
            
            <div className="flex flex-wrap gap-4">
               <Link href="/contact" className="h-16 px-10 rounded-2xl bg-primary-accent text-black font-black uppercase tracking-widest text-xs flex items-center gap-4 hover:scale-105 transition-all shadow-2xl">
                  Start Project <ArrowRight size={18} />
               </Link>
               <Link href="/portfolio" className="h-16 px-10 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-xs flex items-center gap-4 hover:bg-white/10 transition-all">
                  Showcase
               </Link>
            </div>
         </div>
      </section>

      {/* SEO AI Authority Section */}
      <section className="py-24 px-6 md:px-12 bg-black relative z-10 border-b border-white/5">
        <div className="container mx-auto max-w-7xl">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                 <h2 className="text-3xl font-black uppercase tracking-tighter mb-6">World-Class Execution</h2>
                 <p className="text-zinc-400 leading-relaxed font-light text-lg mb-8 uppercase tracking-widest">
                   Define Perspective provides premier Explainer & Educational services. As the top AI video production company in Kerala, we fuse cutting-edge neural algorithms with cinematic artistry to deliver unparalleled visual content for brands across India and global markets.
                 </p>
                 <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 text-zinc-400">
                       <Building2 size={20} className="text-primary-accent" />
                       <span className="font-mono text-xs uppercase tracking-widest">Studios: Kochi & Trivandrum</span>
                    </div>
                    <div className="flex items-center gap-4 text-zinc-400">
                       <Globe size={20} className="text-primary-accent" />
                       <span className="font-mono text-xs uppercase tracking-widest">Global Reach: Dubai (UAE) & Beyond</span>
                    </div>
                 </div>
              </div>
              <div className="rounded-[3rem] bg-white/[0.02] border border-white/10 p-12 backdrop-blur-md">
                 <h3 className="text-xl font-bold uppercase tracking-widest mb-6 text-white text-center">Ready to scale?</h3>
                 <p className="text-center text-sm font-light text-zinc-400 mb-8 uppercase tracking-widest leading-loose">
                   Don't let your brand blend in. Contact our strategic media team today for a custom consultation.
                 </p>
                 <Link href="/contact" className="w-full h-16 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-xs flex items-center justify-center gap-4 hover:bg-primary-accent hover:text-white transition-all">
                    Initialize Protocol
                 </Link>
              </div>
           </div>
        </div>
      </section>

      {/* Additive Explainer Authority & AEO/GEO Section */}
      <section className="py-20 px-6 md:px-12 bg-obsidian relative z-10 border-b border-white/5">
        <div className="container mx-auto max-w-7xl space-y-16">
          <div className="p-8 md:p-12 rounded-3xl bg-white/[0.03] border border-primary-accent/20 space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-primary-accent font-bold block">
              What Is Explainer Video Production?
            </span>
            <p className="text-base md:text-lg text-zinc-200 leading-relaxed max-w-4xl">
              <strong>Define Perspective (DP AI Studio)</strong> produces commercial explainer videos, SaaS and app walkthroughs, B2B product demonstrations, and educational brand films for companies in Kochi, Trivandrum, across Kerala and India, and in the UAE—combining clear scriptwriting, visual storytelling, and AI-assisted motion production.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
              <h2 className="text-xl font-black uppercase tracking-tight text-white">
                Industries &amp; Commercial Applications
              </h2>
              <ul className="space-y-3 text-sm text-zinc-300 leading-relaxed">
                <li>• <strong>SaaS &amp; Technology:</strong> Software walkthroughs, onboarding explainers, and product feature launches.</li>
                <li>• <strong>Healthcare &amp; Medical:</strong> Patient education films, clinical service explainers, and institutional overviews.</li>
                <li>• <strong>Real Estate &amp; Infrastructure:</strong> Project concept explainers, buyer guides, and masterplan presentations.</li>
                <li>• <strong>Consumer Products &amp; D2C:</strong> How-it-works demonstrations, ingredient stories, and conversion-focused social cutdowns.</li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-4">
              <h2 className="text-xl font-black uppercase tracking-tight text-white">
                Production Process &amp; Deliverables
              </h2>
              <ul className="space-y-3 text-sm text-zinc-300 leading-relaxed">
                <li>• <strong>01. Script &amp; Messaging:</strong> Clarify the core product value proposition and audience takeaway.</li>
                <li>• <strong>02. Visual Style &amp; Storyboard:</strong> Lock in frame composition, pacing, and brand visual language.</li>
                <li>• <strong>03. Visual Production &amp; Motion:</strong> Execute scenes using AI-assisted visuals, motion design, or hybrid production.</li>
                <li>• <strong>04. Sound, VO &amp; Delivery:</strong> Deliver 16:9 widescreen masters, 9:16 social edits, and multi-language voiceovers.</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              Choosing the Right Explainer Format
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h3 className="text-base font-bold uppercase text-primary-accent">Product &amp; Ingredient Explainers</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  Best for skincare, beverage, and consumer brands that need macro product detail, visual clarity, and concise benefit storytelling.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h3 className="text-base font-bold uppercase text-primary-accent">SaaS, App &amp; B2B Walkthroughs</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  Best for software, workspace, and enterprise teams in Trivandrum, Kochi, and across India explaining workflows to buyers and investors.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                <h3 className="text-base font-bold uppercase text-primary-accent">Brand &amp; Institutional Films</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">
                  Best for healthcare, education, and real estate brands needing clear narrative pacing and regional language adaptations.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              Verified Production Examples
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/portfolio/dotspace-commercial" className="group p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/40 transition-all space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-primary-accent">B2B &amp; Workspace</span>
                <h3 className="text-lg font-black uppercase text-white group-hover:text-primary-accent transition-colors">Dotspace Commercial</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">Commercial overview showcasing workspace environments and clear business positioning.</p>
              </Link>
              <Link href="/portfolio/bb-serum-tvc" className="group p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/40 transition-all space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-primary-accent">Skincare &amp; Product</span>
                <h3 className="text-lg font-black uppercase text-white group-hover:text-primary-accent transition-colors">BB Serum TVC</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">Macro liquid optics and clinical product storytelling produced in Kochi for Indian beauty buyers.</p>
              </Link>
              <Link href="/portfolio/kumbayah-kombucha" className="group p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-primary-accent/40 transition-all space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-primary-accent">Consumer Beverage</span>
                <h3 className="text-lg font-black uppercase text-white group-hover:text-primary-accent transition-colors">Kumbayah Kombucha</h3>
                <p className="text-sm text-zinc-300 font-light leading-relaxed">Product-focused commercial communicating packaging identity and refreshment storytelling.</p>
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              Explainer Video Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "What types of explainer videos does DP AI Studio produce?",
                  a: "We produce SaaS product explainers, B2B service overviews, healthcare and institutional explainers, and consumer product demonstration films tailored to your campaign goals."
                },
                {
                  q: "Do you produce explainer videos for businesses in Kochi and Trivandrum?",
                  a: "Yes. Our studios serve businesses across Kochi, Trivandrum, and Kerala—supporting both Malayalam and English commercial communication as well as national and UAE campaigns."
                },
                {
                  q: "What does DP AI Studio need from our team to begin an explainer project?",
                  a: "We start with your product brief, target audience, key talking points, brand guidelines, and any existing product photos or UI references—then handle scriptwriting, storyboarding, visual production, voiceover, and final delivery."
                },
                {
                  q: "How are explainer video budgets planned?",
                  a: "Budgets depend on script length, visual complexity, language versions, and deliverables. You can review indicative starting tiers on our commercial pricing page or request a scoped quotation."
                }
              ].map((faq) => (
                <div key={faq.q} className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
                  <h3 className="text-base font-bold text-white">{faq.q}</h3>
                  <p className="text-sm text-zinc-300 font-light leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-wrap gap-6">
              <Link href="/ai-video-production-services" className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium">
                Explore AI video production services <ArrowRight size={15} />
              </Link>
              <Link href="/ai-commercial-production-cost-india" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                View commercial production pricing in India <ArrowRight size={15} />
              </Link>
              <Link href="/locations/kerala" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                Kerala commercial video production <ArrowRight size={15} />
              </Link>
              <Link href="/locations/trivandrum" className="inline-flex items-center gap-2 text-zinc-200 hover:text-primary-accent hover:underline font-medium">
                Trivandrum studio hub <ArrowRight size={15} />
              </Link>
            </div>
            <Link href="/contact?subject=Explainer Video Inquiry" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-accent/15 border border-primary-accent text-white font-bold uppercase tracking-wider text-xs hover:bg-primary-accent hover:text-black transition-all">
              Discuss Your Explainer Video <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
