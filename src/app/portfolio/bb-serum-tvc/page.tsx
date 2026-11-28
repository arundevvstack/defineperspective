import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CaseStudyTemplate from "@/components/portfolio/CaseStudyTemplate";

export const metadata: Metadata = {
  title: "BB Serum TVC | Cinematic AI Ad Production Case Study",
  description: "Visual engineering for high-stakes cosmetics advertising. Discover how we captured the essence of BB Serum through cinematic Macro-visuals and neural post-production.",
  keywords: ["cosmetic TVC India", "beauty product videographer Kerala", "skin care commercial Kochi", "BB Serum brand film", "AI beauty commercials"],
};

const transcript = `[00:01] Close-up of BB Serum bottle with clinical lighting. [00:05] Macro shot of serum liquid viscosity and light refraction. [00:12] Neural skin-tonal preservation sequence. [00:20] Final product reveal with premium branding. [00:28] Call to action: Pure Glow.`;

export default function BBSerumTVCCaseStudy() {
  return (
    <>
      <CaseStudyTemplate
        id="bb-serum"
        title="BB Serum"
        accentTitle="TV Commercial_"
        nodeNumber="04"
        category="Cosmetics & Beauty"
        mission="Deliver a photorealistic and 'clinical yet premium' TVC to launch BB Serum in the Indian luxury market."
        service="Ad Film / TVC"
        sector="Cosmetics & Beauty"
        technical="Macro Cine Optics / Neural Post"
        videoId="8TntXDekuE8"
        craftTitle="Liquid Optics_"
        craftDescription="Beauty advertising is about trust. For BB Serum, we focused on high-magnification liquid photography—capturing the viscosity and light-refraction properties of the serum itself. By using clinical lighting setups and ultra-shallow depth of field, we emphasized the product's premium quality, making it stand out in the crowded Indian skincare landscape."
        aiWorkflowTitle="Skin-Tone & Texture Finishing"
        aiWorkflowDescription="Retouching and skin-tonal preservation handled through our hybrid post-production workflow to maintain natural skin texture, clean glass reflections, and consistent product colour across every cut."
        resultsTitle="Production Output"
        resultsMetric="Macro Optics"
        resultsLabel="30s Commercial Master"
        ctaHeadline="Ready for"
        ctaAccent="Pure Glow?"
        region="Kochi, India"
        transcript={transcript}
      />
      <section className="bg-obsidian text-white pb-28 px-6 md:px-12">
        <div className="container mx-auto max-w-6xl">
          <div className="p-10 md:p-12 rounded-[2.5rem] border border-white/10 bg-white/[0.02] space-y-6">
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-primary-accent">
              Creative Brief & Production Deliverables
            </p>
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
              Skincare Commercial Craft & Distribution Formats
            </h2>
            <p className="text-zinc-300 font-light leading-relaxed max-w-4xl">
              Produced in Kochi for the Indian skincare market, the BB Serum spot balances clinical clarity with tactile cosmetic luxury—pairing macro droplet sequences, controlled specular lighting on glass packaging, and clean end-frame product packshots ready for broadcast and digital campaigns.
            </p>
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-sm">
              <Link
                href="/ai-product-commercials"
                className="inline-flex items-center gap-2 text-primary-accent hover:underline font-medium"
              >
                Explore our product commercial production <ArrowRight size={16} />
              </Link>
              <span className="text-zinc-600 hidden sm:inline">|</span>
              <Link
                href="/ai-tvc-production"
                className="inline-flex items-center gap-2 text-zinc-300 hover:text-white hover:underline font-medium"
              >
                View television & broadcast TVC production <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

