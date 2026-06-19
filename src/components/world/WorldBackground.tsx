"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { WorldBackgroundProps } from "@/types/world";
import { WORLD_BACKGROUND_REGISTRY } from "@/lib/world-registry";

const DEBUG_MODE = false;

/**
 * WorldBackground
 * 
 * A reusable container component that establishes the environment for a specific section.
 * Includes debug mode to verify asset rendering.
 */
export function WorldBackground({
  type,
  className,
  children,
  showFog = false,
  showClouds = false,
  showParticles = false,
  showBirds = false,
  showGrass = false,
}: WorldBackgroundProps) {
  const backgroundImageUrl = WORLD_BACKGROUND_REGISTRY[type];
  const [imageState, setImageState] = useState<"loading" | "loaded" | "error">("loading");

  // Map specific background types to optimal focal points
  const positionMap: Partial<Record<WorldBackgroundType, string>> = {
    "hero-kingdom": "center bottom",
  };

  const bgPosition = positionMap[type] || "center";

  return (
    <section className={cn(
      "relative w-full min-h-screen overflow-hidden",
      DEBUG_MODE && "border-8 border-dashed border-red-500",
      className
    )}>
      
      {/* Hidden Image for Rendering Detection */}
      <img 
        src={backgroundImageUrl} 
        alt="Background Preloader"
        className="hidden"
        onLoad={() => setImageState("loaded")}
        onError={() => setImageState("error")}
      />

      {/* Development Debug Overlay */}
      {DEBUG_MODE && process.env.NODE_ENV === "development" && (
        <div className="absolute top-4 left-4 z-[100] bg-black/90 text-white p-4 rounded-md font-mono text-xs border-2 border-yellow-400 shadow-xl pointer-events-none">
          <p className="font-bold text-yellow-400 mb-2">DEBUG: WorldBackground</p>
          <p><span className="text-gray-400">Type:</span> {type}</p>
          <p><span className="text-gray-400">Path:</span> {backgroundImageUrl}</p>
          <p><span className="text-gray-400">Status:</span> {imageState}</p>
          <p><span className="text-gray-400">Position:</span> {bgPosition}</p>
          {imageState === "error" && (
            <div className="mt-2 p-2 bg-red-900/50 border border-red-500 rounded text-red-200">
              <p className="font-bold">FAILED TO LOAD ASSET</p>
              <p>Please ensure the image exists at the specified path in your public directory.</p>
            </div>
          )}
        </div>
      )}

      {/* Background Base Layer - Moves least (Parallax Depth 1) */}
      <div 
        className={cn(
          "absolute inset-[-10px] w-[calc(100%+20px)] h-[calc(100%+20px)] bg-cover bg-no-repeat transition-transform duration-[400ms] ease-out pointer-events-none",
          imageState === "error" ? "bg-red-950/20" : ""
        )}
        style={imageState !== "error" ? { 
          backgroundImage: `url(${backgroundImageUrl})`,
          backgroundPosition: bgPosition,
          transform: "translate(calc(var(--mouse-x, 0) * -4px), calc(var(--mouse-y, 0) * -4px))"
        } : {}}
      >
        {/* Castle Enhancements (Attached directly to background for synced parallax) */}
        {type === "hero-kingdom" && imageState === "loaded" && (
          <div className="absolute inset-0 pointer-events-none z-10">
            <style>{`
              @keyframes mist-drift {
                0%, 100% { transform: translateX(-2%) scale(1); opacity: 0.4; }
                50% { transform: translateX(2%) scale(1.05); opacity: 0.6; }
              }
              @keyframes castle-dust {
                0% { transform: translate(0, 0) scale(0.5); opacity: 0; }
                20% { opacity: 0.8; }
                80% { opacity: 0.8; }
                100% { transform: translate(-30px, -40px) scale(1.5); opacity: 0; }
              }
            `}</style>

            {/* 1. Atmospheric Haze (Washes out the castle to push it deep into the background) */}
            <div 
              className="absolute pointer-events-none mix-blend-screen opacity-90"
              style={{
                top: "35%", 
                left: "45%", 
                width: "50%",
                height: "50%",
                background: "radial-gradient(ellipse at center, rgba(160, 210, 255, 0.4) 0%, rgba(160, 210, 255, 0.1) 50%, transparent 70%)"
              }}
            />

            {/* 2. Sunlight Edge Glow on Castle */}
            <div 
              className="absolute pointer-events-none mix-blend-overlay opacity-100"
              style={{
                top: "40%",
                left: "55%", 
                width: "35%",
                height: "35%",
                background: "radial-gradient(circle at center, rgba(255, 250, 220, 0.6) 0%, rgba(255, 210, 150, 0.2) 40%, transparent 70%)"
              }}
            />

            {/* 3. Light Mist around Castle Base */}
            <div 
              className="absolute pointer-events-none mix-blend-screen"
              style={{
                top: "60%",
                left: "50%",
                width: "45%",
                height: "25%",
                background: "radial-gradient(ellipse at center, rgba(255,255,255,0.7) 0%, rgba(200,230,255,0.3) 40%, transparent 70%)",
                filter: "blur(20px)",
                animation: "mist-drift 8s ease-in-out infinite"
              }}
            />

            {/* 4. Tiny Drifting Particles Near Castle (Creates massive scale) */}
            <div className="absolute" style={{ top: "45%", left: "55%", width: "35%", height: "35%" }}>
              {Array.from({ length: 20 }).map((_, i) => {
                const seed = i * 137.5;
                return (
                  <div 
                    key={i}
                    className="absolute rounded-full bg-white mix-blend-screen shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                    style={{
                      left: `${10 + (seed % 80)}%`,
                      top: `${10 + ((seed * 13) % 80)}%`,
                      width: `${1 + (seed % 2.5)}px`,
                      height: `${1 + (seed % 2.5)}px`,
                      animation: `castle-dust ${7 + (seed % 6)}s linear infinite`,
                      animationDelay: `${-(seed % 7)}s`
                    }}
                  />
                )
              })}
            </div>
          </div>
        )}
      </div>
      
      {/* Future: Grass Layer (Foreground) */}
      {showGrass && (
        <div className="absolute bottom-0 w-full h-32 z-10 pointer-events-none">
          {/* GrassLayer component will go here */}
        </div>
      )}

      {/* Future: Fog Layer */}
      {showFog && (
        <div className="absolute inset-0 z-20 pointer-events-none mix-blend-screen opacity-50 bg-gradient-to-t from-white/10 to-transparent">
          {/* FogLayer component will go here */}
        </div>
      )}

      {/* Future: Particle Layer */}
      {showParticles && (
        <div className="absolute inset-0 z-30 pointer-events-none">
          {/* ParticleLayer component will go here */}
        </div>
      )}

      {/* Future: Bird Layer */}
      {showBirds && (
        <div className="absolute inset-0 z-30 pointer-events-none">
          {/* BirdLayer component will go here */}
        </div>
      )}

      {/* Future: Cloud Layer */}
      {showClouds && (
        <div className="absolute inset-0 z-40 pointer-events-none">
          {/* CloudLayer component will go here */}
        </div>
      )}

      {/* Interactive Content Layer */}
      <div className="relative z-50 w-full h-full flex flex-col">
        {children}
      </div>
      
    </section>
  );
}
