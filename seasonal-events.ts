export type SeasonId =
  | "moon_bloom"
  | "solar_festival"
  | "shadow_night"
  | "starfall";

export type SeasonalEvent = {
  id: SeasonId;
  name: string;
  description: string;
  startMonth: number;
  endMonth: number;
  bonusExperience: number;
  bonusCatchChance: number;
  rewardSparks: number;
  rewardTokens: number;
};

export const SEASONAL_EVENTS: SeasonalEvent[] = [
  {
    id: "moon_bloom",
    name: "Moon Bloom",
    description: "The Moonforest blooms with magical energy.",
    startMonth: 3,
    endMonth: 5,
    bonusExperience: 1.25,
    bonusCatchChance: 5,
    rewardSparks: 150,
    rewardTokens: 10
  },
  {
    id: "solar_festival",
    name: "Solar Festival",
    description: "A celebration of light and fire.",
    startMonth: 6,
    endMonth: 8,
    bonusExperience: 1.5,
    bonusCatchChance: 8,
    rewardSparks: 250,
    rewardTokens: 15
  },
  {
    id: "shadow_night",
    name: "Shadow Night",
    description: "Rare shadow creatures appear more often.",
    startMonth: 9,
    endMonth: 10,
    bonusExperience: 1.3,
    bonusCatchChance: 10,
    rewardSparks: 300,
    rewardTokens: 20
  },
  {
    id: "starfall",
    name: "Starfall Festival",
    description: "Celestial energy fills the world.",
    startMonth: 11,
    endMonth: 12,
    bonusExperience: 1.75,
    bonusCatchChance: 12,
    rewardSparks: 400,
    rewardTokens: 30
  }
];

export function getActiveSeason(date = new Date()): SeasonalEvent | null {
  const month = date.getMonth() + 1;

  return (
    SEASONAL_EVENTS.find(
      event => month >= event.startMonth && month <= event.endMonth
    ) ?? null
  );
}

export function calculateSeasonExperience(
  baseExperience: number,
  date = new Date()
): number {
  if (!Number.isFinite(baseExperience) || baseExperience < 0) {
    throw new Error("Invalid base experience");
  }

  const season = getActiveSeason(date);

  return Math.floor(
    baseExperience * (season?.bonusExperience ?? 1)
  );
}

export function getSeasonCatchBonus(date = new Date()): number {
  return getActiveSeason(date)?.bonusCatchChance ?? 0;
}

export function getSeasonCompletionReward(date = new Date()) {
  const season = getActiveSeason(date);

  if (!season) return null;

  return {
    sparks: season.rewardSparks,
    tokens: season.rewardTokens
  };
}