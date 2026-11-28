export type TreasureChest = {
  id: string;
  name: string;
  requiredLevel: number;
  sparks: number;
  tokens: number;
  experience: number;
};

export const TREASURE_CHESTS: TreasureChest[] = [
  {
    id: "wooden_chest",
    name: "Wooden Chest",
    requiredLevel: 1,
    sparks: 50,
    tokens: 0,
    experience: 20
  },
  {
    id: "silver_chest",
    name: "Silver Chest",
    requiredLevel: 10,
    sparks: 150,
    tokens: 2,
    experience: 75
  },
  {
    id: "golden_chest",
    name: "Golden Chest",
    requiredLevel: 20,
    sparks: 350,
    tokens: 5,
    experience: 150
  },
  {
    id: "celestial_chest",
    name: "Celestial Chest",
    requiredLevel: 40,
    sparks: 1000,
    tokens: 15,
    experience: 500
  }
];

export function openTreasureChest(
  chestId: string,
  playerLevel: number
) {
  const chest = TREASURE_CHESTS.find(
    item => item.id === chestId
  );

  if (!chest) {
    throw new Error("Treasure chest not found");
  }

  if (playerLevel < chest.requiredLevel) {
    throw new Error("Your level is too low");
  }

  return {
    chestId: chest.id,
    sparks: chest.sparks,
    tokens: chest.tokens,
    experience: chest.experience
  };
}