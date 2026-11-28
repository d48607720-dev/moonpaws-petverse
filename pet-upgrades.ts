export type PetStats = {
  hp: number;
  attack: number;
  defense: number;
  speed: number;
};

export function upgradePetStats(
  stats: PetStats,
  upgrade: "hp" | "attack" | "defense" | "speed"
): PetStats {
  const updated = { ...stats };

  switch (upgrade) {
    case "hp":
      updated.hp += 10;
      break;

    case "attack":
      updated.attack += 3;
      break;

    case "defense":
      updated.defense += 3;
      break;

    case "speed":
      updated.speed += 2;
      break;
  }

  return updated;
}

export function getUpgradePrice(level: number) {
  return Math.max(10, level * 15);
}