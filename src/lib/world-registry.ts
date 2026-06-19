import { WorldBackgroundType, WorldCategory } from "@/types/world";

/**
 * Centralized asset registry for world backgrounds.
 * Maps each WorldBackgroundType to its corresponding image asset path.
 * 
 * TODO: Add the actual images to the public/images/worlds directory.
 */
export const WORLD_BACKGROUND_REGISTRY: Record<WorldBackgroundType, string> = {
  // Bright World
  "hero-kingdom": "/images/worlds/bright/backgrounds/hero-kingdom.webp",
  "skills-meadow": "/images/worlds/bright/backgrounds/skills-meadow.webp",
  "journey-road": "/images/worlds/bright/backgrounds/journey-road.webp",
  "footer-kingdom": "/images/worlds/bright/backgrounds/footer-kingdom.webp",

  // Dark World
  "crystal-cavern": "/images/worlds/dark/backgrounds/crystal-cavern.webp",
  "underground-castle": "/images/worlds/dark/backgrounds/underground-castle.webp",
  "lava-trials": "/images/worlds/dark/backgrounds/lava-trials.webp",
};

/**
 * Utility to determine the category (bright/dark) of a given world.
 * This can be useful for adjusting text colors or overlay gradients automatically.
 */
export const getWorldCategory = (type: WorldBackgroundType): WorldCategory => {
  const darkWorlds: WorldBackgroundType[] = [
    "crystal-cavern",
    "underground-castle",
    "lava-trials",
  ];
  return darkWorlds.includes(type) ? "dark" : "bright";
};
