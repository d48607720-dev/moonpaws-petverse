export type EvolutionStage = {
  id: string;
  name: string;
  requiredLevel: number;
  hpMultiplier: number;
  attackMultiplier: number;
};

export const EVOLUTION_STAGES: EvolutionStage[] = [
  {
    id: "baby",
    name: "Baby",
    requiredLevel: 1,
    hpMultiplier: 1,
    attackMultiplier: 1
  },
  {
    id: "teen",
    name: "Teen",
    requiredLevel: 10,
    hpMultiplier: 1.5,
    attackMultiplier: 1.4
  },
  {
    id: "adult",
    name: "Adult",
    requiredLevel: 20,
    hpMultiplier: 2,
    attackMultiplier: 1.8
  },
  {
    id: "ultimate",
    name: "Ultimate",
    requiredLevel: 35,
    hpMultiplier: 3,
    attackMultiplier: 2.5
  }
];

export function getEvolutionStage(level: number) {
  return [...EVOLUTION_STAGES]
    .reverse()
    .find(stage => level >= stage.requiredLevel)
    ?? EVOLUTION_STAGES[0];
}

export function canEvolve(level: number, currentStage: string) {
  const nextStage = EVOLUTION_STAGES.find(
    stage => stage.requiredLevel > level
  );

  if (!nextStage) return false;

  return currentStage !== "ultimate";
}