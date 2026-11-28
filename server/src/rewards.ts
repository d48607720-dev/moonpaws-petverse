
export type Reward = {
  sparks: number;
  tokens: number;
  xp: number;
};

export const REWARDS = {
  firstCatch: {
    sparks: 25,
    tokens: 10,
    xp: 35
  },
  battleWin: {
    sparks: 15,
    tokens: 3,
    xp: 25
  },
  dailyLogin: {
    sparks: 10,
    tokens: 2,
    xp: 10
  },
  dailyQuest: {
    sparks: 20,
    tokens: 5,
    xp: 20
  },
  achievement: {
    sparks: 50,
    tokens: 15,
    xp: 50
  }
} satisfies Record<string, Reward>;

export function calculateReward(
  reward: Reward,
  multiplier = 1
): Reward {
  const safeMultiplier = Math.max(0, Math.min(multiplier, 5));

  return {
    sparks: Math.floor(reward.sparks * safeMultiplier),
    tokens: Math.floor(reward.tokens * safeMultiplier),
    xp: Math.floor(reward.xp * safeMultiplier)
  };
}
