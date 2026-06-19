import React from "react";
import { cn } from "@/lib/utils";

export interface BirdLayerProps {
  className?: string;
  zIndex?: number;
}

const BirdSVG = () => (
  <svg viewBox="0 0 32 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white">
    <path d="M16 12C12 4 4 4 0 8C4 0 12 0 16 6C20 0 28 0 32 8C28 4 20 4 16 12Z" />
  </svg>
);

export function BirdLayer({ className, zIndex = 15 }: BirdLayerProps) {
  // We procedurally generate 3 natural flocks using a single scalable SVG.
  // This eliminates the grid-like artifacts caused by the old sprite sheets.
  const flocks = [
    {
      id: "flock-far",
      baseTop: "65%", // Near horizon clouds
      baseLeft: "20vw",
      speed: "160s",
      floatSpeed: "12s",
      birds: [
        { top: 0, left: 0, size: 10, rot: 5, op: 0.25 },
        { top: 12, left: -25, size: 8, rot: 15, op: 0.2 },
        { top: -8, left: -20, size: 9, rot: 0, op: 0.15 },
        { top: 20, left: -50, size: 11, rot: 10, op: 0.25 },
        { top: 4, left: -45, size: 8, rot: -5, op: 0.2 },
        { top: 28, left: -70, size: 10, rot: 5, op: 0.2 },
        { top: -4, left: -75, size: 9, rot: 0, op: 0.15 },
      ]
    },
    {
      id: "flock-mid",
      baseTop: "25%", // Upper-middle sky
      baseLeft: "50vw",
      speed: "110s",
      floatSpeed: "9s",
      birds: [
        { top: 0, left: 0, size: 16, rot: -5, op: 0.45 },
        { top: 18, left: -35, size: 14, rot: 5, op: 0.35 },
        { top: -12, left: -30, size: 15, rot: -10, op: 0.4 },
        { top: 8, left: -65, size: 13, rot: 0, op: 0.35 },
        { top: 30, left: -75, size: 16, rot: 12, op: 0.45 },
      ]
    },
    {
      id: "flock-near",
      baseTop: "12%", // Very high up, away from text
      baseLeft: "80vw",
      speed: "70s",
      floatSpeed: "7s",
      birds: [
        { top: 0, left: 0, size: 28, rot: -8, op: 0.7 },
        { top: 25, left: -50, size: 24, rot: 4, op: 0.55 },
        { top: -20, left: -60, size: 26, rot: -4, op: 0.65 },
        { top: 12, left: -100, size: 22, rot: 8, op: 0.5 },
      ]
    }
  ];

  return (
    <>
      <style>{`
        @keyframes bird-vertical-drift {
          0%, 100% { transform: translateY(0px) rotate(var(--bird-rot)); }
          50% { transform: translateY(-12px) rotate(var(--bird-rot)); }
        }
        .animate-bird-float {
          animation: bird-vertical-drift var(--float-speed) ease-in-out infinite;
          animation-delay: var(--bird-delay, 0s);
        }
      `}</style>
      <div 
        className={cn("absolute inset-[-20px] w-[calc(100%+40px)] h-[calc(100%+40px)] pointer-events-none overflow-hidden transition-transform duration-[400ms] ease-out", className)} 
        style={{ 
          zIndex,
          transform: "translate(calc(var(--mouse-x, 0) * -15px), calc(var(--mouse-y, 0) * -15px))"
        }}
      >
        {flocks.map((flock) => (
          <div 
            key={flock.id}
            className="absolute inset-y-0 w-[200vw] flex motion-safe:animate-cloud-drift"
            style={{ 
              "--cloud-speed": flock.speed,
              willChange: "transform",
              transform: "translate3d(0, 0, 0)"
            } as React.CSSProperties}
          >
            {[-1, 0, 1].map((loopIndex) => (
              <div 
                key={loopIndex} 
                className="absolute" 
                style={{ top: flock.baseTop, left: `calc(${flock.baseLeft} - ${loopIndex * 100}vw)` }}
              >
                <div className="relative">
                  {flock.birds.map((bird, i) => (
                    <div 
                      key={i}
                      className="absolute animate-bird-float drop-shadow-md"
                      style={{
                        top: `${bird.top}px`,
                        left: `${bird.left}px`,
                        width: `${bird.size}px`,
                        height: `${bird.size / 2}px`, // Maintain 2:1 aspect ratio matching the SVG
                        opacity: bird.op,
                        "--bird-rot": `${bird.rot}deg`,
                        "--float-speed": flock.floatSpeed,
                        "--bird-delay": `${i * 0.4}s`,
                      } as React.CSSProperties}
                    >
                      <BirdSVG />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
