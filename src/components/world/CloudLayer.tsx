import React from "react";
import { cn } from "@/lib/utils";
import { CLOUD_REGISTRY, CloudAssetType } from "@/lib/cloud-registry";

export interface CloudLayerProps {
  /** Type of cloud asset to display */
  type?: CloudAssetType;
  /** Additional wrapper classes */
  className?: string;
  /** Opacity of the layer (0 to 1) */
  opacity?: number;
  /** z-index for layering order */
  zIndex?: number;
}

const speedMap: Record<CloudAssetType, string> = {
  "cloud-far": "80s",
  "cloud-mid": "45s",
  "cloud-near": "25s",
};

const blurMap: Record<CloudAssetType, string> = {
  "cloud-far": "blur(2px)",
  "cloud-mid": "blur(1px)",
  "cloud-near": "blur(0px)",
};

// Strategic composition across 3 depth layers using continuous formations.
// Clouds overlap to form unified bands without isolated fragments.
const cloudLayouts: Record<CloudAssetType, { top: string, left: string, width: string, opacity: number }[]> = {
  "cloud-far": [
    // Continuous distant band raised extremely high into the sky
    { top: "12%", left: "5vw", width: "420px", opacity: 0.20 },
    { top: "15%", left: "15vw", width: "480px", opacity: 0.20 },
    { top: "10%", left: "25vw", width: "410px", opacity: 0.20 },
    { top: "14%", left: "35vw", width: "460px", opacity: 0.20 },
    { top: "13%", left: "45vw", width: "400px", opacity: 0.20 },
    { top: "11%", left: "55vw", width: "450px", opacity: 0.20 },
    { top: "15%", left: "65vw", width: "400px", opacity: 0.20 },
    { top: "12%", left: "75vw", width: "450px", opacity: 0.20 },
    { top: "14%", left: "85vw", width: "400px", opacity: 0.20 },
    { top: "10%", left: "95vw", width: "450px", opacity: 0.20 },
  ],
  "cloud-mid": [
    // Continuous dense upper-middle band raised to the very top
    { top: "-2%", left: "4vw", width: "650px", opacity: 0.45 },
    { top: "-8%", left: "16vw", width: "550px", opacity: 0.45 },
    { top: "0%", left: "28vw", width: "700px", opacity: 0.45 },
    { top: "-5%", left: "40vw", width: "600px", opacity: 0.45 },
    { top: "-6%", left: "52vw", width: "600px", opacity: 0.45 },
    { top: "-2%", left: "64vw", width: "600px", opacity: 0.45 },
    { top: "-4%", left: "76vw", width: "600px", opacity: 0.45 },
    { top: "-1%", left: "88vw", width: "650px", opacity: 0.45 },
  ],
  "cloud-near": [
    // Scaled-down primary cloud framing the top right
    { top: "-5%", left: "70vw", width: "650px", opacity: 0.85 },
  ],
};

/**
 * Reusable Cloud Layer Component
 * Features a lightweight CSS-only cloud drift animation.
 * Respects prefers-reduced-motion to disable animation if needed.
 */
export function CloudLayer({
  type = "cloud-near",
  className,
  opacity = 1,
  zIndex = 40,
}: CloudLayerProps) {
  const assetUrl = CLOUD_REGISTRY[type];
  const speed = speedMap[type];
  const blurValue = blurMap[type];

  const baseClouds = cloudLayouts[type];

  // Duplicate for seamless 100vw loop translation in any wind direction
  const clouds = [
    ...baseClouds,
    ...baseClouds.map(c => ({ ...c, left: `calc(${c.left} - 100vw)` })),
    ...baseClouds.map(c => ({ ...c, left: `calc(${c.left} + 100vw)` }))
  ];

  return (
    <div
      className={cn("absolute inset-[-15px] w-[calc(100%+30px)] h-[calc(100%+30px)] pointer-events-none overflow-hidden transition-transform duration-[400ms] ease-out", className)}
      style={{ 
        zIndex, 
        opacity,
        // Fade clouds dynamically as they enter the left content area
        WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0.25) 100%)",
        maskImage: "linear-gradient(to left, rgba(0,0,0,1) 50%, rgba(0,0,0,0.25) 100%)",
        transform: "translate(calc(var(--mouse-x, 0) * -10px), calc(var(--mouse-y, 0) * -10px))"
      }}
    >
      <div 
        className="absolute inset-0 w-[200vw] h-full flex motion-safe:animate-cloud-drift"
        style={{ 
          "--cloud-speed": speed,
          willChange: "transform",
          transform: "translate3d(0, 0, 0)"
        } as React.CSSProperties}
      >
        {clouds.map((cloud, i) => (
          <img 
            key={i}
            src={assetUrl}
            alt="cloud"
            // object-contain but without fixed height, preserving exact aspect ratio.
            className="absolute select-none pointer-events-none" 
            style={{ 
              top: cloud.top,
              left: cloud.left,
              width: cloud.width,
              opacity: cloud.opacity,
              filter: blurValue,
              // Composite masking: horizontal fade + subtle vertical feathering
              WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)",
              maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)",
              WebkitMaskComposite: "source-in",
              maskComposite: "intersect",
            }} 
          />
        ))}
      </div>
    </div>
  );
}
