export type DailyActivity = {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardSparks: number;
  rewardTokens: number;
  rewardExperience: number;
};

export const DAILY_ACTIVITIES: DailyActivity[] = [
  {
    id: "daily_explore",
    title: "Little Explorer",
    description: "Explore the world 3 times.",
    target: 3,
    rewardSparks: 40,
    rewardTokens: 2,
    rewardExperience: 30
  },
  {
    id: "daily_catch",
    title: "Creature Hunter",
    description: "Catch 2 creatures.",
    target: 2,
    rewardSparks: 60,
    rewardTokens: 3,
    rewardExperience: 40
  },
  {
    id: "daily_battle",
    title: "Brave Warrior",
    description: "Complete 3 battles.",
    target: 3,
    rewardSparks: 70,
    rewardTokens: 3,
    rewardExperience: 50
  },
  {
    id: "daily_feed",
    title: "Best Friend",
    description: "Feed a creature 2 times.",
    target: 2,
    rewardSparks: 35,
    rewardTokens: 1,
    rewardExperience: 25
  }
];

export type DailyActivityProgress = {
  activityId: string;
  progress: number;
  completed: boolean;
  claimed: boolean;
};

export function createDailyProgress(): DailyActivityProgress[] {
  return DAILY_ACTIVITIES.map(activity => ({
    activityId: activity.id,
    progress: 0,
    completed: false,
    claimed: false
  }));
}

export function updateDailyProgress(
  progress: DailyActivityProgress[],
  activityId: string,
  amount = 1
): DailyActivityProgress[] {
  if (!Number.isInteger(amount) || amount < 1) {
    throw new Error("Amount must be a positive integer");
  }

  const activity = DAILY_ACTIVITIES.find(
    item => item.id === activityId
  );

  if (!activity) {
    throw new Error("Daily activity not found");
  }

  return progress.map(item => {
    if (item.activityId !== activityId || item.claimed) {
      return item;
    }

    const nextProgress = Math.min(
      activity.target,
      item.progress + amount
    );

    return {
      ...item,
      progress: nextProgress,
      completed: nextProgress >= activity.target
    };
  });
}

export function claimDailyActivity(
  progress: DailyActivityProgress[],
  activityId: string
) {
  const activity = DAILY_ACTIVITIES.find(
    item => item.id === activityId
  );

  const current = progress.find(
    item => item.activityId === activityId
  );

  if (!activity || !current) {
    throw new Error("Daily activity not found");
  }

  if (!current.completed) {
    throw new Error("Activity is not completed");
  }

  if (current.claimed) {
    throw new Error("Reward already claimed");
  }

  return {
    progress: progress.map(item =>
      item.activityId === activityId
        ? { ...item, claimed: true }
        : item
    ),
    reward: {
      sparks: activity.rewardSparks,
      tokens: activity.rewardTokens,
      experience: activity.rewardExperience
    }
  };
}