export type WeeklyChallenge = {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardSparks: number;
  rewardTokens: number;
  rewardExperience: number;
};

export const WEEKLY_CHALLENGES: WeeklyChallenge[] = [
  {
    id: "weekly_catcher",
    title: "Master Catcher",
    description: "Catch 20 creatures.",
    target: 20,
    rewardSparks: 500,
    rewardTokens: 30,
    rewardExperience: 250
  },
  {
    id: "weekly_explorer",
    title: "World Traveler",
    description: "Explore 30 locations.",
    target: 30,
    rewardSparks: 400,
    rewardTokens: 25,
    rewardExperience: 200
  },
  {
    id: "weekly_warrior",
    title: "Battle Champion",
    description: "Win 15 battles.",
    target: 15,
    rewardSparks: 600,
    rewardTokens: 35,
    rewardExperience: 300
  },
  {
    id: "weekly_collector",
    title: "Collector's Dream",
    description: "Collect 5 different species.",
    target: 5,
    rewardSparks: 450,
    rewardTokens: 30,
    rewardExperience: 250
  }
];

export type WeeklyProgress = {
  challengeId: string;
  progress: number;
  completed: boolean;
  claimed: boolean;
};

export function createWeeklyProgress(): WeeklyProgress[] {
  return WEEKLY_CHALLENGES.map(challenge => ({
    challengeId: challenge.id,
    progress: 0,
    completed: false,
    claimed: false
  }));
}

export function updateWeeklyProgress(
  progress: WeeklyProgress[],
  challengeId: string,
  amount = 1
): WeeklyProgress[] {
  if (!Number.isInteger(amount) || amount < 1) {
    throw new Error("Amount must be a positive integer");
  }

  const challenge = WEEKLY_CHALLENGES.find(
    item => item.id === challengeId
  );

  if (!challenge) {
    throw new Error("Weekly challenge not found");
  }

  return progress.map(item => {
    if (item.challengeId !== challengeId || item.claimed) {
      return item;
    }

    const nextProgress = Math.min(
      challenge.target,
      item.progress + amount
    );

    return {
      ...item,
      progress: nextProgress,
      completed: nextProgress >= challenge.target
    };
  });
}

export function claimWeeklyReward(
  progress: WeeklyProgress[],
  challengeId: string
) {
  const challenge = WEEKLY_CHALLENGES.find(
    item => item.id === challengeId
  );

  const current = progress.find(
    item => item.challengeId === challengeId
  );

  if (!challenge || !current) {
    throw new Error("Weekly challenge not found");
  }

  if (!current.completed) {
    throw new Error("Challenge is not completed");
  }

  if (current.claimed) {
    throw new Error("Reward already claimed");
  }

  return {
    progress: progress.map(item =>
      item.challengeId === challengeId
        ? { ...item, claimed: true }
        : item
    ),
    reward: {
      sparks: challenge.rewardSparks,
      tokens: challenge.rewardTokens,
      experience: challenge.rewardExperience
    }
  };
}