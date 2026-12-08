"use client";

import React from "react";
import Link from "next/link";
import { Compass, Building2, Trees, ArrowUpRight, Sparkles } from "lucide-react";
import {
  CITY_WAYPOINTS,
  DP_AI_CORP_PREVIEW_SPACES,
  CityWaypoint,
} from "@/data/ai-city/world-manifest";

interface ArchitecturalDirectoryProps {
  activeWaypoint: CityWaypoint;
  onSelectWaypoint: (wp: CityWaypoint) => void;
  webglSupported: boolean;
  onEnter3D?: () => void;
  reason?: "reduced-motion" | "no-webgl" | "user-toggle";
}

export default function ArchitecturalDirectory({
  activeWaypoint,
  onSelectWaypoint,
  webglSupported,
  onEnter3D,
  reason = "user-toggle",
}: ArchitecturalDirectoryProps) {
  return (
    <div className="h-full w-full overflow-y-auto bg-[#0f1412] text-stone-100 px-4 sm:px-8 pt-24 pb-20">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="rounded-3xl border border-stone-700/60 bg-stone-900/70 p-6 sm:p-10 backdrop-blur-md">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono uppercase tracking-widest text-emerald-300">
                <Trees className="h-3.5 w-3.5" />
                2D Architectural Directory &amp; Accessible Explorer
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                DP AI City — Tropical Masterplan &amp; DP AI Corp
              </h2>
              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                {reason === "no-webgl"
                  ? "WebGL hardware acceleration is unavailable on this browser. Explore the complete DP AI City masterplan and DP AI Corp headquarters below."
                  : reason === "reduced-motion"
                  ? "Reduced-motion mode is active. Explore DP AI City and DP AI Corp through the accessible architectural directory below."
                  : "Explore every zone of DP AI City and preview the upcoming DP AI Corp interior wings."}
              </p>
            </div>
            {webglSupported && onEnter3D && (
              <button
                type="button"
                onClick={onEnter3D}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400 shrink-0"
              >
                <Sparkles className="h-4 w-4" />
                Launch Interactive 3D World
              </button>
            )}
          </div>
        </div>

        {/* City Waypoints */}
        <section aria-labelledby="city-zones-heading" className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-400">
            <Compass className="h-4 w-4 text-amber-400" />
            <h3 id="city-zones-heading">DP AI City Masterplan Zones (Phase 1)</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CITY_WAYPOINTS.map((wp) => {
              const selected = wp.id === activeWaypoint.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => {
                    onSelectWaypoint(wp);
                    if (webglSupported && onEnter3D) onEnter3D();
                  }}
                  className={`text-left rounded-2xl border p-5 transition ${
                    selected
                      ? "border-amber-400/70 bg-stone-800/90"
                      : "border-stone-800 bg-stone-900/60 hover:border-stone-600"
                  }`}
                >
                  <p className="text-[11px] font-mono uppercase tracking-widest text-amber-300/90">
                    {wp.subtitle}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold text-white">{wp.name}</h4>
                  <p className="mt-2 text-sm text-stone-300 leading-relaxed">{wp.description}</p>
                  <p className="mt-3 text-xs text-stone-400 border-t border-stone-800 pt-2.5">
                    {wp.architecturalNote}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* DP AI Corp Headquarters Preview */}
        <section aria-labelledby="hq-wings-heading" className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stone-400">
            <Building2 className="h-4 w-4 text-emerald-400" />
            <h3 id="hq-wings-heading">DP AI Corp — Headquarters Directory</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {DP_AI_CORP_PREVIEW_SPACES.map((space) => (
              <div
                key={space.id}
                className="rounded-2xl border border-stone-800 bg-stone-900/60 p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-block rounded-full border border-stone-700 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest text-stone-400">
                    {space.wing}
                  </span>
                  <h4 className="mt-2 text-lg font-semibold text-white">{space.name}</h4>
                  <p className="mt-2 text-sm text-stone-300 leading-relaxed">{space.summary}</p>
                </div>
                <Link
                  href={space.relatedHref}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-300 hover:text-amber-200"
                >
                  {space.relatedLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

