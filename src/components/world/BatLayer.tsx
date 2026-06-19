import React from "react";
import { cn } from "@/lib/utils";
import { BAT_REGISTRY, BatAssetType } from "@/lib/bat-registry";

export interface BatLayerProps {
  /** Type of bat asset to display */
  type?: BatAssetType;
  /** Additional wrapper classes */
  className?: string;
  /** Opacity of the layer (0 to 1) */
  opacity?: number;
  /** z-index for layering order */
  zIndex?: number;
}

/**
 * Reusable Bat Layer Component
 * Prepared for future animation integration (e.g., flapping bats, swarms).
 */
export function BatLayer({
  type = "bats-sheet",
  className,
  opacity = 1,
  zIndex = 30,
}: BatLayerProps) {
  const assetUrl = BAT_REGISTRY[type];

  return (
    <div
      className={cn("absolute inset-0 pointer-events-none bg-no-repeat bg-center", className)}
      style={{
        zIndex,
        opacity,
        backgroundImage: `url(${assetUrl})`,
        // Future parallax/animation styles will attach here or wrapper
      }}
    />
  );
}
