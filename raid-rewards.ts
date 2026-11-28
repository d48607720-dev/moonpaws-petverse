export type RaidReward = {
  sparks: number;
  tokens: number;
  experience: number;
};

export function calculateRaidReward(
  damage: number,
  bossDefeated: boolean
): RaidReward {
  if (!bossDefeated || damage <= 0) {
    return {
      sparks: 0,
      tokens: 0,
      experience: 0
    };
  }

  return {
    sparks: Math.floor(Math.min(damage, 100000) / 100),
    tokens: Math.max(1, Math.floor(damage / 10000)),
    experience: Math.floor(Math.min(damage, 100000) / 20)
  };
}