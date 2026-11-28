export const DAILY_REWARDS = [
  { day: 1, sparks: 10, tokens: 0 },
  { day: 2, sparks: 15, tokens: 0 },
  { day: 3, sparks: 20, tokens: 1 },
  { day: 4, sparks: 25, tokens: 1 },
  { day: 5, sparks: 35, tokens: 2 },
  { day: 6, sparks: 50, tokens: 3 },
  { day: 7, sparks: 100, tokens: 5 }
] as const;

export function getDailyReward(streak: number) {
  const day = ((Math.max(1, streak) - 1) % 7) + 1;

  return DAILY_REWARDS.find(
    reward => reward.day === day
  )!;
}