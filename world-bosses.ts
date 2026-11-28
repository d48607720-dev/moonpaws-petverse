export type WorldBoss = {
  id: string;
  name: string;
  description: string;
  level: number;
  maxHp: number;
  attack: number;
  defense: number;
  rewardSparks: number;
  rewardTokens: number;
};

export const WORLD_BOSSES: WorldBoss[] = [
  {
    id: "moon_dragon",
    name: "Moon Dragon",
    description: "Древний дракон лунного измерения.",
    level: 30,
    maxHp: 50000,
    attack: 350,
    defense: 150,
    rewardSparks: 1000,
    rewardTokens: 50
  },
  {
    id: "shadow_titan",
    name: "Shadow Titan",
    description: "Титан, поглощённый тёмной энергией.",
    level: 45,
    maxHp: 100000,
    attack: 500,
    defense: 250,
    rewardSparks: 2000,
    rewardTokens: 100
  },
  {
    id: "celestial_phoenix",
    name: "Celestial Phoenix",
    description: "Легендарная птица небесного пламени.",
    level: 60,
    maxHp: 200000,
    attack: 750,
    defense: 350,
    rewardSparks: 3500,
    rewardTokens: 200
  }
];

export function getWorldBoss(id: string) {
  return WORLD_BOSSES.find(boss => boss.id === id) ?? null;
}

export function calculateBossHealth(
  boss: WorldBoss,
  damage: number
) {
  return Math.max(
    0,
    boss.maxHp - Math.max(0, damage)
  );
}

export function isBossDefeated(remainingHp: number) {
  return remainingHp <= 0;
}