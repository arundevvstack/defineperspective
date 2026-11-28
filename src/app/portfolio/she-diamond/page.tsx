import { Metadata } from "next";
import GlassNavbar from "@/components/glass-navbar";
import { Play, Zap, Target, Star, CheckCircle2, ArrowRight, Video, Sparkles, Globe, BrainCircuit, Cpu } from "lucide-react";
import LiteYouTube from "@/components/lite-youtube";
import Link from "next/link";
import CaseStudyCTA from "@/components/portfolio/case-study-cta";

export const metadata: Metadata = {
  title: "Best AI Video Production Company in Kerala | DP AI Studio India",
  description: "Experience the ultimate in AI luxury jewelry advertising. Explore the cinematic SHE Diamond commercial by Define Perspective Studios.",
  keywords: ["AI jewelry ad India", "luxury jewelry video Kochi", "SHE diamond AI commercial"],
};

export default function SHEDiamondAICaseStudy() {
  return (
    <main className="min-h-screen bg-obsidian text-white pt-40 pb-40 px-6 md:px-12 relative overflow-hidden theme-blue">
      <GlassNavbar />
      <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-primary-accent/5 blur-[250px] rounded-full pointer-events-none" />
      <div className="container mx-auto max-w-6xl relative z-10 text-center">
        <header className="mb-40 space-y-12">
          <div className="flex items-center gap-4 justify-center">
            <div className="px-4 py-1.5 rounded-full text-[10px] font-mono font-black text-primary-accent uppercase tracking-[0.3em] bg-primary-accent/10 backdrop-blur-md">
              Case Study: Node 10 // AI Luxury
            </div>
          </div>
          <h1 className="text-6xl md:text-[8rem] font-blacker uppercase leading-[0.8] text-white italic">
            SHE <br />
            <span className="text-primary-accent">Diamond AI_</span>
          </h1>
        </header>
        <section className="mb-24">
           <div className="relative aspect-video rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
              <LiteYouTube videoId="ZKsTHF772K0" title="SHE Diamond AI TVC" priority />
           </div>
        </section>

        <section className="mb-24 text-left space-y-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-10 rounded-[2.5rem] border border-white/10 bg-white/[0.03] space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary-accent">
                Project Overview & Creative Direction
              </p>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                Luxury Jewellery Storytelling
              </h2>
              <p className="text-zinc-300 font-light leading-relaxed">
                SHE Diamond AI TVC was directed as a high-fashion jewellery commercial built around close-up sparkle, composed camera movement, and editorial restraint. The goal was to present fine diamond pieces with the polish expected by luxury retail buyers while maintaining tight control over mood, pacing, and frame composition.
              </p>
            </div>
            <div className="p-10 rounded-[2.5rem] border border-white/10 bg-white/[0.03] space-y-4">
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary-accent">
                Visual Challenge & Optical Approach
              </p>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                Light, Facets & Material Realism
              </h2>
              <p className="text-zinc-300 font-light leading-relaxed">
                Fine jewellery demands accurate specular highlights, clean shadow falloff, and believable metal-to-skin contrast. Rather than relying on generic synthetic textures, our visual direction focused on controlled key lighting, macro framing, and deliberate reflections so every stone and setting reads crisply on widescreen and mobile displays.
              </p>
            </div>
          </div>

          <div className="p-10 md:p-12 rounded-[2.5rem] border border-white/10 bg-white/[0.02] space-y-6">
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary-accent">
              Production Process & Deliverables
            </p>
            <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tight text-white">
              From Lookbook to Commercial Master
            </h2>
            <div className="grid sm:grid-cols-3 gap-6 pt-2">
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">01. Visual Lookbook</h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Lighting references, jewellery framing studies, and editorial pacing mapped before sequence generation.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">02. Hybrid Craft & Polish</h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Shot-by-shot continuity checks, colour grading, and clean editorial transitions tailored to luxury campaigns.
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">03. Commercial Output</h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Delivered as a widescreen commercial master suited for digital brand films, showroom screens, and campaign rollouts.
                </p>
              </div>
            </div>
            <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4 text-sm">
              <Link
                href="/ai-jewellery-commercials"
                className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium"
              >
                Explore our jewellery commercial production services <ArrowRight size={16} />
              </Link>
              <span className="text-zinc-600 hidden sm:inline">|</span>
              <Link
                href="/ai-luxury-brand-films"
                className="inline-flex items-center gap-2 text-zinc-300 hover:text-white hover:underline font-medium"
              >
                See our approach to luxury brand films <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="p-12 md:p-32 rounded-[5rem] border border-white/5 bg-white/5 backdrop-blur-3xl">
           <h4 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-16 italic">Ready for <br /><span className="text-primary-accent">Neural Luxury?</span></h4>
           <Link href="/contact" className="h-20 px-16 rounded-2xl bg-transparent border-2 border-primary-accent text-white font-black uppercase tracking-widest text-sm hover:scale-105 transition-all shadow-xl inline-flex items-center justify-center gap-4 hover:bg-transparent    transition-all duration-300">Launch AI Commercial <ArrowRight size={20} /></Link>
        </section>
      </div>
    </main>
  );
}
