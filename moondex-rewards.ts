export type MoonDexReward = {
  speciesRequired: number;
  rewardSparks: number;
  rewardTokens: number;
  rewardExperience: number;
  title: string;
};

export const MOONDEX_REWARDS: MoonDexReward[] = [
  {
    speciesRequired: 1,
    rewardSparks: 25,
    rewardTokens: 2,
    rewardExperience: 20,
    title: "First Discovery"
  },
  {
    speciesRequired: 3,
    rewardSparks: 75,
    rewardTokens: 5,
    rewardExperience: 60,
    title: "Curious Explorer"
  },
  {
    speciesRequired: 5,
    rewardSparks: 150,
    rewardTokens: 10,
    rewardExperience: 120,
    title: "Creature Friend"
  },
  {
    speciesRequired: 8,
    rewardSparks: 250,
    rewardTokens: 20,
    rewardExperience: 200,
    title: "MoonDex Researcher"
  },
  {
    speciesRequired: 12,
    rewardSparks: 500,
    rewardTokens: 40,
    rewardExperience: 400,
    title: "MoonDex Master"
  }
];

export function getMoonDexRewards(
  discoveredSpecies: number
): MoonDexReward[] {
  if (!Number.isInteger(discoveredSpecies) || discoveredSpecies < 0) {
    throw new Error("Invalid discovered species count");
  }

  return MOONDEX_REWARDS.filter(
    reward => discoveredSpecies >= reward.speciesRequired
  );
}

export function getNextMoonDexReward(
  discoveredSpecies: number
): MoonDexReward | null {
  if (!Number.isInteger(discoveredSpecies) || discoveredSpecies < 0) {
    throw new Error("Invalid discovered species count");
  }

  return (
    MOONDEX_REWARDS.find(
      reward => discoveredSpecies < reward.speciesRequired
    ) ?? null
  );
}

export function getMoonDexCompletion(
  discoveredSpecies: number,
  totalSpecies = 12
) {
  if (
    !Number.isInteger(discoveredSpecies) ||
    !Number.isInteger(totalSpecies) ||
    totalSpecies < 1 ||
    discoveredSpecies < 0 ||
    discoveredSpecies > totalSpecies
  ) {
    throw new Error("Invalid MoonDex completion values");
  }

  return {
    discovered: discoveredSpecies,
    total: totalSpecies,
    percentage: Math.floor(
      (discoveredSpecies / totalSpecies) * 100
    ),
    completed: discoveredSpecies >= totalSpecies
  };
}