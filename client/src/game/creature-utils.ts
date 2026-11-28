
import { CREATURES } from "./game-content";

export function rarityClass(rarity: string): string {
  const map: Record<string, string> = {
    "Обычный": "common",
    "Необычный": "uncommon",
    "Редкий": "rare",
    "Эпический": "epic",
    "Легендарный": "legendary",
    "Мифический": "mythic"
  };

  return map[rarity] ?? "common";
}

export function creaturePower(
  creatureId: string,
  level = 1
): number {
  const creature = CREATURES.find(item => item.id === creatureId);

  if (!creature) return 0;

  return creature.attack * 2 +
    creature.hp / 4 +
    Math.max(0, level - 1) * 3;
}

export function getUnlockedRegions(level: number): string[] {
  return [
    { id: "moonforest", level: 1 },
    { id: "ashen-edge", level: 3 },
    { id: "tide-isles", level: 5 },
    { id: "whispering-grove", level: 7 },
    { id: "cloud-steps", level: 10 },
    { id: "old-workshop", level: 12 },
    { id: "radiant-sanctum", level: 15 }
  ]
    .filter(region => level >= region.level)
    .map(region => region.id);
}
