"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Building2, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import {
  HEADQUARTERS_SPACES,
  CORP_DEPARTMENTS,
  VIRTUAL_GUIDES,
  MediaSlot,
} from "@/data/ai-city/world-manifest";

function ArchitecturalMediaFrame({
  media,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: {
  media: MediaSlot;
  sizes?: string;
}) {
  const aspectClass =
    media.aspect === "3:4"
      ? "aspect-[3/4]"
      : media.aspect === "4:3"
      ? "aspect-[4/3]"
      : "aspect-[16/9]";

  if (media.assetReady) {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-stone-900 ${aspectClass}`}>
        <Image
          src={media.targetPath}
          alt={media.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-stone-800 bg-gradient-to-br from-stone-900 via-[#171c19] to-stone-950 p-5 ${aspectClass}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest text-amber-300">
          {media.slotId}
        </span>
        <span className="text-[10px] font-mono text-stone-500">{media.aspect}</span>
      </div>
      <div className="space-y-1">
        <p className="text-xs font-medium text-stone-200">{media.caption}</p>
        <p className="text-[11px] font-mono text-stone-500">{media.targetPath}</p>
      </div>
    </div>
  );
}

export function HeadquartersSpacesShowcase() {
  const [selectedId, setSelectedId] = useState(HEADQUARTERS_SPACES[0].id);
  const current =
    HEADQUARTERS_SPACES.find((s) => s.id === selectedId) || HEADQUARTERS_SPACES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Headquarters architectural zones">
        {HEADQUARTERS_SPACES.map((space) => {
          const active = space.id === current.id;
          return (
            <button
              key={space.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(space.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                active
                  ? "bg-amber-500 text-stone-950 font-semibold"
                  : "border border-stone-800 bg-stone-900/70 text-stone-300 hover:border-stone-600 hover:text-white"
              }`}
            >
              {space.category}: {space.name.split("&")[0].trim()}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="grid gap-8 rounded-3xl border border-stone-800 bg-stone-900/50 p-6 sm:p-8 lg:grid-cols-12 items-center"
      >
        <div className="lg:col-span-7">
          <ArchitecturalMediaFrame media={current.media} />
        </div>
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-amber-400">
            <Building2 className="h-3.5 w-3.5" />
            {current.category} Architecture
          </span>
          <h3 className="text-2xl font-semibold text-white">{current.name}</h3>
          <p className="text-sm text-stone-300 leading-relaxed">{current.summary}</p>
          <p className="border-t border-stone-800 pt-4 text-xs text-stone-400 leading-relaxed">
            {current.architecturalDetails}
          </p>
        </div>
      </div>
    </div>
  );
}

export function DepartmentsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {CORP_DEPARTMENTS.map((dept) => (
        <article
          key={dept.id}
          className="flex flex-col justify-between rounded-3xl border border-stone-800 bg-stone-900/50 p-6 space-y-5"
        >
          <div className="space-y-4">
            <ArchitecturalMediaFrame media={dept.media} />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-emerald-400">
                <Layers className="h-3.5 w-3.5" />
                <span>DP AI Corp Department</span>
              </div>
              <h3 className="text-xl font-semibold text-white">{dept.name}</h3>
              <p className="text-xs font-medium text-amber-300/90">{dept.purpose}</p>
              <p className="text-sm text-stone-300 leading-relaxed">{dept.description}</p>
            </div>
            <ul className="space-y-1.5 border-t border-stone-800/80 pt-3">
              {dept.capabilities.map((cap) => (
                <li key={cap} className="text-xs text-stone-400 flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 rounded-full bg-amber-400 shrink-0" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-stone-800 pt-4 text-xs font-mono uppercase tracking-wider">
            <Link
              href={dept.primaryHref}
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200"
            >
              <span>{dept.primaryLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={dept.secondaryHref}
              className="text-stone-400 hover:text-white transition"
            >
              {dept.secondaryLabel}
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function VirtualGuidesShowcase() {
  const [activeGuideId, setActiveGuideId] = useState(VIRTUAL_GUIDES[0].id);
  const activeGuide =
    VIRTUAL_GUIDES.find((g) => g.id === activeGuideId) || VIRTUAL_GUIDES[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-start">
      <div className="lg:col-span-5 space-y-3">
        {VIRTUAL_GUIDES.map((guide) => {
          const selected = guide.id === activeGuide.id;
          return (
            <button
              key={guide.id}
              type="button"
              onClick={() => setActiveGuideId(guide.id)}
              className={`w-full text-left rounded-2xl border p-5 transition ${
                selected
                  ? "border-amber-400/70 bg-stone-800/80"
                  : "border-stone-800 bg-stone-900/50 hover:border-stone-700"
              }`}
            >
              <p className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                {guide.role}
              </p>
              <h3 className="mt-1 text-base font-semibold text-white">{guide.name}</h3>
              <p className="mt-1 text-xs text-stone-400">{guide.disclosure}</p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 rounded-3xl border border-stone-800 bg-stone-900/60 p-6 sm:p-8 grid gap-6 sm:grid-cols-12 items-center">
        <div className="sm:col-span-5">
          <ArchitecturalMediaFrame media={activeGuide.media} />
        </div>
        <div className="sm:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-emerald-300">
            <Sparkles className="h-3 w-3" />
            {activeGuide.disclosure}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">{activeGuide.name}</h3>
            <p className="text-xs text-stone-400 mt-0.5">{activeGuide.personality}</p>
          </div>
          <blockquote className="rounded-2xl border border-stone-800 bg-stone-950/70 p-4 text-sm text-stone-200 italic leading-relaxed">
            &ldquo;{activeGuide.sampleGreeting}&rdquo;
          </blockquote>
          <div className="space-y-1.5">
            <p className="text-[10px] font-mono uppercase tracking-widest text-stone-400">
              Approved Guidance Scope
            </p>
            <ul className="space-y-1 text-xs text-stone-300">
              {activeGuide.approvedTopics.map((topic) => (
                <li key={topic}>• {topic}</li>
              ))}
            </ul>
            <p className="pt-2 text-[11px] text-stone-500">{activeGuide.interactionBoundary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

