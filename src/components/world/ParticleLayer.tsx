import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ParticleLayerProps {
  className?: string;
  opacity?: number;
  zIndex?: number;
}

interface Particle {
  x: number;
  y: number;
  z: number; // 1: Far, 2: Mid, 3: Near
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  color: string;
  baseOpacity: number;
  opacity: number;
  phaseSpeed: number;
  phaseX: number;
  phaseY: number;
  isSpiral: boolean;
  cluster: number;
}

export function ParticleLayer({
  className,
  opacity = 1,
  zIndex = 30,
}: ParticleLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const handleResize = () => {
      canvas.width = window.innerWidth + 100;
      canvas.height = window.innerHeight + 100;
      initParticles();
    };

    const colors = [
      "255, 245, 180", // Soft yellow glow
      "255, 215, 80",  // Warm golden
      "255, 190, 90",  // Slight orange tint
      "255, 250, 210", // Pale gold
    ];

    const resetParticle = (p: Partial<Particle>, canvasW: number, canvasH: number): Particle => {
      const rand = Math.random();
      let z = 1; // Far
      if (rand > 0.5) z = 2; // Mid
      if (rand > 0.85) z = 3; // Near

      let size, baseOpacity, vx, vy;
      
      // Intense wind physics: strong positive vx (right), strong negative vy (up)
      if (z === 1) {
        size = Math.random() * 2 + 2;
        baseOpacity = Math.random() * 0.15 + 0.05;
        vx = -(Math.random() * 0.8 + 0.5); // Wind: -0.5 to -1.3
        vy = (Math.random() * -0.8) - 0.5; // Rise: -0.5 to -1.3
      } else if (z === 2) {
        size = Math.random() * 3 + 5;
        baseOpacity = Math.random() * 0.2 + 0.1;
        vx = -(Math.random() * 2.0 + 1.2); // Wind: -1.2 to -3.2
        vy = (Math.random() * -2.0) - 1.2; // Rise: -1.2 to -3.2
      } else {
        size = Math.random() * 8 + 10;
        baseOpacity = Math.random() * 0.3 + 0.15;
        vx = -(Math.random() * 4.0 + 2.5); // Wind: -2.5 to -6.5
        vy = (Math.random() * -4.0) - 2.5; // Rise: -2.5 to -6.5
      }

      // Spawn Clusters matching environment features
      const cluster = Math.floor(Math.random() * 3);
      let x = 0;
      let y = canvasH;
      
      // Start them slightly further right so they have room to blow across the screen to the left
      if (cluster === 0) {
        x = canvasW * (0.6 + Math.random() * 0.5); 
        y = canvasH * (0.85 + Math.random() * 0.15);
      } else if (cluster === 1) {
        x = canvasW * (0.4 + Math.random() * 0.4);
        y = canvasH * (0.75 + Math.random() * 0.25);
      } else {
        x = canvasW * (0.1 + Math.random() * 0.3);
        y = canvasH * (0.8 + Math.random() * 0.2);
      }

      return {
        ...p,
        x,
        y,
        z,
        vx,
        vy,
        size,
        baseSize: size,
        color: colors[Math.floor(Math.random() * colors.length)],
        baseOpacity,
        opacity: 0, 
        phaseSpeed: Math.random() * 0.04 + 0.02, // Faster twinkling in strong wind
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        isSpiral: Math.random() > 0.6, // 40% chance to spiral violently in the wind
        cluster,
      } as Particle;
    };

    const initParticles = () => {
      particles = [];
      const particleCount = 100; // Increased count for a stronger wind effect

      for (let i = 0; i < particleCount; i++) {
        const p = resetParticle({}, canvas.width, canvas.height);
        p.y = canvas.height * (0.2 + Math.random() * 0.8); // Pre-warm across the whole sky
        particles.push(p);
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, index) => {
        // Core drift movement (Strong Wind)
        p.x += p.vx;
        p.y += p.vy;

        // Phases
        p.phaseX += p.phaseSpeed;
        if (p.isSpiral) {
          p.phaseY += p.phaseSpeed;
        }

        // Sway / Spiral
        p.x += Math.sin(p.phaseX) * (1.2 * p.z); // Wider swaying in heavy wind
        if (p.isSpiral) {
          p.y += Math.cos(p.phaseY) * (1.2 * p.z);
        }

        // --- Opacity Logic ---
        let fadeFactor = 1;
        
        // 1. Fade in quickly from the bottom
        const distanceFromBottom = canvas.height - p.y;
        if (distanceFromBottom < 100) {
          fadeFactor = distanceFromBottom / 100;
        }
        
        // 2. Fly high into the sky before disappearing
        const deathZoneY = canvas.height * 0.10; // Reach upper 10% of sky
        const fadeZoneY = canvas.height * 0.60; // Begin fading at mid-sky
        if (p.y < fadeZoneY) {
          fadeFactor = Math.max(0, (p.y - deathZoneY) / (fadeZoneY - deathZoneY));
        }

        // 3. Natural twinkle modulation
        const twinkle = ((Math.sin(p.phaseX * 2) + 1) / 2) * 0.4 + 0.6; // 0.6 to 1.0
        
        p.opacity = p.baseOpacity * fadeFactor * twinkle;

        // Recycle if it floats too high, goes invisible, or blows off the left edge
        if (p.y < deathZoneY || (p.opacity < 0.01 && p.y < canvas.height * 0.6) || p.x < -50) {
          particles[index] = resetParticle(p, canvas.width, canvas.height);
        }

        // Render
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        
        // Heavy bloom/glow (Soft edges, strong blur falloff)
        ctx.shadowBlur = p.z * 10; // z1=10, z2=20, z3=30
        ctx.shadowColor = `rgba(${p.color}, ${p.opacity * 2})`; // Intense glow core

        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    window.addEventListener("resize", handleResize);
    handleResize(); 
    drawParticles();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      className={cn("absolute inset-[-25px] w-[calc(100%+50px)] h-[calc(100%+50px)] pointer-events-none overflow-hidden transition-transform duration-[400ms] ease-out", className)} 
      style={{ 
        zIndex, 
        opacity,
        transform: "translate(calc(var(--mouse-x, 0) * -25px), calc(var(--mouse-y, 0) * -25px))",
      }}
    >
      <canvas 
        ref={canvasRef}
        className="block w-full h-full mix-blend-screen"
      />
    </div>
  );
}
