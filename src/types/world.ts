export type WorldCategory = "bright" | "dark";

export type BrightWorldBackground =
  | "hero-kingdom"
  | "skills-meadow"
  | "journey-road"
  | "footer-kingdom";

export type DarkWorldBackground =
  | "crystal-cavern"
  | "underground-castle"
  | "lava-trials";

export type WorldBackgroundType = BrightWorldBackground | DarkWorldBackground;

export interface WorldBackgroundProps {
  /** The specific world background to display */
  type: WorldBackgroundType;
  /** Additional wrapper classes */
  className?: string;
  /** Content to render over the background */
  children?: React.ReactNode;
  
  // Feature flags for future layered effects
  showFog?: boolean;
  showClouds?: boolean;
  showParticles?: boolean;
  showBirds?: boolean;
  showGrass?: boolean;
}
