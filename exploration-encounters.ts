export type HiddenCreature = {
  id: string;
  name: string;
  regionId: string;
  rarity: string;
  chance: number;
  requiredLevel: number;
};

export const HIDDEN_CREATURES: HiddenCreature[] = [
  {
    id: "lunar_fox",
    name: "Lunar Fox",
    regionId: "moonforest",
    rarity: "Rare",
    chance: 15,
    requiredLevel: 3
  },
  {
    id: "crystal_wisp",
    name: "Crystal Wisp",
    regionId: "crystal_caves",
    rarity: "Epic",
    chance: 8,
    requiredLevel: 12
  },
  {
    id: "shadow_stalker",
    name: "Shadow Stalker",
    regionId: "shadow_realm",
    rarity: "Legendary",
    chance: 4,
    requiredLevel: 25
  },
  {
    id: "celestial_spirit",
    name: "Celestial Spirit",
    regionId: "celestial_sanctuary",
    rarity: "Mythic",
    chance: 1,
    requiredLevel: 40
  }
];

export function findHiddenCreature(
  regionId: string,
  playerLevel: number,
  randomValue = Math.random() * 100
) {
  const creatures = HIDDEN_CREATURES.filter(creature =>
    creature.regionId === regionId &&
    playerLevel >= creature.requiredLevel
  );

  for (const creature of creatures) {
    if (randomValue < creature.chance) {
      return creature;
    }

    randomValue -= creature.chance;
  }

  return null;
}