import React from "react";
import { cn } from "@/lib/utils";
import { GRASS_REGISTRY } from "@/lib/grass-registry";

export interface GrassLayerProps {
  className?: string;
  opacity?: number;
  zIndex?: number;
  // Type is deprecated as the component now manages all layers internally
  type?: any; 
}

export function GrassLayer({
  className,
  opacity = 1,
  zIndex = 50,
}: GrassLayerProps) {
  const grassA = GRASS_REGISTRY["grass-a"];
  const grassB = GRASS_REGISTRY["grass-b"];

  // Randomly generate flowers to overlay in Layer 2
  const flowers = Array.from({ length: 30 }).map((_, i) => {
    const seed = i * 137.5;
    const colors = ["#FFD700", "#FFFFFF", "#FFB6C1", "#FFFACD"]; // Yellow, White, Pink, Lemon
    return {
      left: `${10 + (seed % 80)}%`, // Avoid extreme edges
      bottom: `${2 + (seed % 35)}%`, // Spread vertically
      size: 1.5 + (seed % 2.5),
      color: colors[Math.floor(seed) % colors.length],
      delay: `${(seed % 5)}s`
    };
  });

  return (
    <div 
      className={cn("absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden h-[35vh] min-h-[250px]", className)}
      style={{ zIndex, opacity }}
    >
      <style>{`
        @keyframes flower-sway {
          0%, 100% { transform: rotate(15deg) translateX(4px); }
          50% { transform: rotate(-15deg) translateX(-4px); }
        }
        @keyframes grass-wind-far {
          0%, 100% { transform: skewX(0deg) translateX(0px); }
          50% { transform: skewX(-3deg) translateX(-15px); }
        }
        @keyframes grass-wind-mid {
          0%, 100% { transform: skewX(0deg) translateX(0px); }
          50% { transform: skewX(-5deg) translateX(-25px); }
        }
        @keyframes grass-wind-near {
          0%, 100% { transform: skewX(0deg) translateX(0px); }
          50% { transform: skewX(-8deg) translateX(-45px); }
        }
      `}</style>

      {/* Layer 3: Distant Landscape Transition */}
      <div 
        className="absolute bottom-0 w-[calc(100%+40px)] h-[60%] left-[-20px] transition-transform duration-[400ms] ease-out opacity-90"
        style={{
          transform: "translate(calc(var(--mouse-x, 0) * -8px), calc(var(--mouse-y, 0) * -4px)) scale(0.9)",
          transformOrigin: "bottom center",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 40%, black 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 40%, black 100%)",
        }}
      >
        <div 
          className="absolute inset-0 w-full h-full bg-repeat-x"
          style={{
            backgroundImage: `url(${grassA})`,
            backgroundSize: "auto 100%",
            backgroundPosition: "bottom",
            transformOrigin: "bottom center",
            animation: "grass-wind-far 6s ease-in-out infinite",
          }}
        />
      </div>

      {/* Layer 2: Medium Grass and Flowers */}
      <div 
        className="absolute bottom-[-5px] w-[calc(100%+60px)] h-[75%] left-[-30px] transition-transform duration-[400ms] ease-out"
        style={{
          transform: "translate(calc(var(--mouse-x, 0) * -14px), calc(var(--mouse-y, 0) * -6px)) scale(1.0)",
          transformOrigin: "bottom center",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 30%, black 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 30%, black 100%)",
        }}
      >
        <div 
          className="absolute inset-0 w-full h-full bg-repeat-x"
          style={{
            backgroundImage: `url(${grassB})`,
            backgroundSize: "auto 100%",
            backgroundPosition: "bottom",
            transformOrigin: "bottom center",
            animation: "grass-wind-mid 6s ease-in-out infinite",
          }}
        >
          {/* Randomized Accent Flowers attached to moving grass */}
          <div className="absolute inset-0 pointer-events-none">
            {flowers.map((f, i) => (
              <div 
                key={i}
                className="absolute rounded-full"
                style={{
                  left: f.left,
                  bottom: f.bottom,
                  width: `${f.size}px`,
                  height: `${f.size}px`,
                  backgroundColor: f.color,
                  boxShadow: `0 0 ${f.size * 1.5}px ${f.color}`,
                  animationName: "flower-sway",
                  animationDuration: "2s",
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                  animationDelay: f.delay,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Layer 1: Very Close Foreground Grass (Unblurred) */}
      <div 
        className="absolute bottom-[-15px] w-[calc(100%+80px)] h-[90%] left-[-40px] transition-transform duration-[400ms] ease-out"
        style={{
          transform: "translate(calc(var(--mouse-x, 0) * -22px), calc(var(--mouse-y, 0) * -10px)) scale(1.1)",
          transformOrigin: "bottom center",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 20%, black 100%)",
        }}
      >
        <div 
          className="absolute inset-0 w-full h-full bg-repeat-x"
          style={{
            backgroundImage: `url(${grassA})`,
            backgroundSize: "auto 100%",
            backgroundPosition: "bottom",
            transformOrigin: "bottom center",
            animation: "grass-wind-near 6s ease-in-out infinite",
          }}
        />
      </div>
    </div>
  );
}
