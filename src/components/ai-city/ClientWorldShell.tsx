"use client";

import React, { Component, useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Compass,
  Map,
  Loader2,
  ArrowUp,
  ArrowDown,
  ArrowRight as ArrowRightIcon,
  X,
} from "lucide-react";
import {
  CITY_WAYPOINTS,
  DP_AI_CORP_PREVIEW_SPACES,
  CityWaypoint,
} from "@/data/ai-city/world-manifest";
import ArchitecturalDirectory from "./ArchitecturalDirectory";
import type { MoveInput } from "./DpAiCityScene";

const DpAiCityScene = dynamic(() => import("./DpAiCityScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#d7e5e0] via-[#c7dad4] to-[#9fb8ae] text-stone-900 px-6 text-center">
      <div className="max-w-md rounded-3xl border border-stone-900/10 bg-white/75 p-7 backdrop-blur-xl shadow-2xl space-y-4">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-amber-400">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
        <div className="space-y-1.5">
          <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-amber-700 font-semibold">
            Define Perspective // Virtual World
          </p>
          <h2 className="text-lg font-semibold text-stone-900">
            Entering DP AI City
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            Preparing tropical landscape, freshwater lake, and DP AI Corp architectural campus...
          </p>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-900/10">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-amber-500" />
        </div>
      </div>
    </div>
  ),
});

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export default function ClientWorldShell() {
  const [activeWaypoint, setActiveWaypoint] = useState<CityWaypoint>(CITY_WAYPOINTS[0]);
  const [mode, setMode] = useState<"3d" | "directory">("3d");
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showCorpDrawer, setShowCorpDrawer] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  const moveInputRef = useRef<MoveInput>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    const hasWebgl = detectWebGL();
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setWebglSupported(hasWebgl);
    setReducedMotion(prefersReduced);
    if (!hasWebgl || prefersReduced) {
      setMode("directory");
    } else {
      // Pre-warm the isolated 3D chunk immediately on client mount
      void import("./DpAiCityScene");
    }
  }, []);

  // Keyboard WASD / Arrow navigation
  useEffect(() => {
    const onKey = (down: boolean) => (e: KeyboardEvent) => {
      if (mode !== "3d") return;
      const k = e.key.toLowerCase();
      if (k === "w" || e.key === "ArrowUp") moveInputRef.current.forward = down;
      if (k === "s" || e.key === "ArrowDown") moveInputRef.current.backward = down;
      if (k === "a" || e.key === "ArrowLeft") moveInputRef.current.left = down;
      if (k === "d" || e.key === "ArrowRight") moveInputRef.current.right = down;
    };
    const keyDown = onKey(true);
    const keyUp = onKey(false);
    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    return () => {
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
    };
  }, [mode]);

  const setMove = useCallback((dir: keyof MoveInput, active: boolean) => {
    moveInputRef.current[dir] = active;
  }, []);

  const handleSelectWaypoint = useCallback((wp: CityWaypoint) => {
    setActiveWaypoint(wp);
    if (wp.id === "dp-ai-corp-atrium") {
      setShowCorpDrawer(true);
    }
  }, []);

  const fallbackDirectory = (
    <ArchitecturalDirectory
      activeWaypoint={activeWaypoint}
      onSelectWaypoint={handleSelectWaypoint}
      webglSupported={webglSupported}
      onEnter3D={webglSupported ? () => setMode("3d") : undefined}
      reason={!webglSupported ? "no-webgl" : reducedMotion ? "reduced-motion" : "user-toggle"}
    />
  );

  return (
    <div
      className="fixed inset-0 z-[60] overflow-hidden bg-[#d7e4df]"
      role="region"
      aria-label="DP AI City Interactive Virtual World"
    >
      {/* Top Navigation & Orientation Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-2 p-2.5 sm:p-5">
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3 rounded-full border border-stone-900/15 bg-stone-950/85 px-3 py-1.5 sm:px-3.5 sm:py-2 text-stone-100 backdrop-blur-md shadow-lg whitespace-nowrap shrink-0">
          <Compass className="h-4 w-4 text-amber-400 shrink-0" />
          <div className="leading-tight">
            <p className="text-[11px] font-semibold tracking-wide text-white whitespace-nowrap">
              DP AI CITY
            </p>
            <p className="hidden sm:block text-[10px] font-mono text-stone-300 whitespace-nowrap">
              {activeWaypoint.name}
            </p>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowCorpDrawer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-900/15 bg-stone-950/85 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-medium text-white backdrop-blur-md shadow-lg transition hover:bg-stone-900 whitespace-nowrap"
          >
            <Building2 className="h-3.5 w-3.5 text-amber-400 shrink-0" />
            <span className="hidden sm:inline">DP AI Corp</span>
            <span className="sm:hidden">HQ</span>
          </button>

          <button
            type="button"
            onClick={() => setMode((m) => (m === "3d" ? "directory" : "3d"))}
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-900/15 bg-stone-950/85 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-medium text-white backdrop-blur-md shadow-lg transition hover:bg-stone-900 whitespace-nowrap"
          >
            <Map className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span className="hidden sm:inline">
              {mode === "3d" ? "2D Directory" : "3D World"}
            </span>
            <span className="sm:hidden">{mode === "3d" ? "2D Map" : "3D"}</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-full border border-stone-900/15 bg-white/95 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-stone-900 backdrop-blur-md shadow-lg transition hover:bg-white whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Exit to Website</span>
            <span className="sm:hidden">Exit</span>
          </Link>
        </div>
      </header>

      {/* Main Viewport: 3D Scene or 2D Directory */}
      {mode === "3d" && webglSupported ? (
        <SceneErrorBoundary fallback={fallbackDirectory}>
          <DpAiCityScene
            activeWaypoint={activeWaypoint}
            onSelectWaypoint={handleSelectWaypoint}
            moveInputRef={moveInputRef}
            onSceneReady={() => setSceneReady(true)}
          />
        </SceneErrorBoundary>
      ) : (
        fallbackDirectory
      )}

      {/* DP AI Corp Headquarters Drawer */}
      {showCorpDrawer && (
        <aside className="fixed right-3 top-16 sm:right-5 sm:top-20 z-30 w-[calc(100vw-1.5rem)] max-w-sm rounded-3xl border border-stone-700/60 bg-stone-950/90 p-5 text-stone-100 backdrop-blur-xl shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                Central Headquarters
              </p>
              <h2 className="text-lg font-semibold text-white">DP AI Corp</h2>
            </div>
            <button
              type="button"
              onClick={() => setShowCorpDrawer(false)}
              aria-label="Close headquarters panel"
              className="rounded-full p-1 text-stone-400 hover:bg-stone-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs text-stone-300 leading-relaxed">
            Contemporary tropical headquarters of Define Perspective &amp; DP AI Studio. Phase 1
            establishes the exterior campus; interior studio wings unlock in Phase 2.
          </p>
          <div className="mt-4 space-y-2.5 max-h-60 overflow-y-auto pr-1">
            {DP_AI_CORP_PREVIEW_SPACES.map((s) => (
              <Link
                key={s.id}
                href={s.relatedHref}
                className="block rounded-xl border border-stone-800 bg-stone-900/80 p-3 transition hover:border-amber-400/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">{s.name}</span>
                  <span className="text-[10px] font-mono text-amber-300">{s.wing}</span>
                </div>
                <p className="mt-1 text-[11px] text-stone-400">{s.summary}</p>
              </Link>
            ))}
          </div>
        </aside>
      )}

      {/* Bottom Waypoint Dock & Movement Controls (3D mode only) */}
      {mode === "3d" && webglSupported && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex flex-col gap-3 p-3 sm:p-5">
          <div className="flex items-end justify-between gap-3">
            {/* Active zone card */}
            <div className="pointer-events-auto hidden md:block max-w-sm rounded-2xl border border-stone-900/15 bg-stone-950/80 p-4 text-stone-100 backdrop-blur-md shadow-lg">
              <p className="text-[10px] font-mono uppercase tracking-widest text-amber-400">
                {activeWaypoint.subtitle}
              </p>
              <h2 className="mt-0.5 text-sm font-semibold text-white">{activeWaypoint.name}</h2>
              <p className="mt-1 text-xs text-stone-300 leading-relaxed">
                {activeWaypoint.description}
              </p>
            </div>

            {/* Touch / Click D-Pad for mobile & accessibility */}
            <div className="pointer-events-auto ml-auto flex flex-col items-center gap-1 rounded-2xl border border-stone-900/15 bg-stone-950/75 p-2 text-white backdrop-blur-md shadow-lg">
              <button
                type="button"
                aria-label="Move forward"
                onPointerDown={() => setMove("forward", true)}
                onPointerUp={() => setMove("forward", false)}
                onPointerLeave={() => setMove("forward", false)}
                className="rounded-lg bg-stone-800/90 p-2 hover:bg-stone-700 active:bg-amber-500 active:text-black"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label="Move left"
                  onPointerDown={() => setMove("left", true)}
                  onPointerUp={() => setMove("left", false)}
                  onPointerLeave={() => setMove("left", false)}
                  className="rounded-lg bg-stone-800/90 p-2 hover:bg-stone-700 active:bg-amber-500 active:text-black"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move backward"
                  onPointerDown={() => setMove("backward", true)}
                  onPointerUp={() => setMove("backward", false)}
                  onPointerLeave={() => setMove("backward", false)}
                  className="rounded-lg bg-stone-800/90 p-2 hover:bg-stone-700 active:bg-amber-500 active:text-black"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Move right"
                  onPointerDown={() => setMove("right", true)}
                  onPointerUp={() => setMove("right", false)}
                  onPointerLeave={() => setMove("right", false)}
                  className="rounded-lg bg-stone-800/90 p-2 hover:bg-stone-700 active:bg-amber-500 active:text-black"
                >
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className="text-[9px] font-mono text-stone-400">
                {sceneReady ? "WASD / Drag" : "Initializing"}
              </span>
            </div>
          </div>

          {/* Waypoint Pills */}
          <nav
            aria-label="DP AI City Waypoints"
            className="pointer-events-auto flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CITY_WAYPOINTS.map((wp) => {
              const active = wp.id === activeWaypoint.id;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => handleSelectWaypoint(wp)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium backdrop-blur-md transition shadow-md ${
                    active
                      ? "bg-amber-500 text-stone-950 font-semibold"
                      : "border border-stone-900/15 bg-stone-950/80 text-stone-100 hover:bg-stone-900"
                  }`}
                >
                  {wp.name}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}

