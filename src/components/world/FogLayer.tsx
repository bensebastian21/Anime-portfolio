import React from "react";
import { cn } from "@/lib/utils";
import { FOG_REGISTRY, FogAssetType } from "@/lib/fog-registry";

export interface FogLayerProps {
  /** Type of fog asset to display */
  type?: FogAssetType;
  /** Additional wrapper classes */
  className?: string;
  /** Opacity of the layer (0 to 1) */
  opacity?: number;
  /** z-index for layering order */
  zIndex?: number;
}

/**
 * Reusable Fog Layer Component
 * Prepared for future animation integration (e.g., slowly shifting fog).
 */
export function FogLayer({
  type = "fog-layers",
  className,
  opacity = 0.5,
  zIndex = 20,
}: FogLayerProps) {
  const assetUrl = FOG_REGISTRY[type];

  return (
    <div
      className={cn("absolute inset-0 pointer-events-none bg-no-repeat bg-center mix-blend-screen", className)}
      style={{
        zIndex,
        opacity,
        backgroundImage: `url(${assetUrl})`,
        // Future parallax/animation styles will attach here or wrapper
      }}
    />
  );
}
