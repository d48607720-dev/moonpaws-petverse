export type ExplorationEvent = {
  id: string;
  name: string;
  description: string;
  chance: number;
  rewardSparks: number;
  rewardExperience: number;
};

export const EXPLORATION_EVENTS: ExplorationEvent[] = [
  {
    id: "moonfall",
    name: "Moonfall",
    description: "С неба падают лунные искры!",
    chance: 25,
    rewardSparks: 50,
    rewardExperience: 20
  },
  {
    id: "ancient_discovery",
    name: "Ancient Discovery",
    description: "Ты нашёл древний артефакт.",
    chance: 15,
    rewardSparks: 100,
    rewardExperience: 50
  },
  {
    id: "mystic_blessing",
    name: "Mystic Blessing",
    description: "Магия мира благословляет тебя.",
    chance: 10,
    rewardSparks: 150,
    rewardExperience: 100
  },
  {
    id: "meteor_shower",
    name: "Meteor Shower",
    description: "Метеоритный дождь принёс сокровища!",
    chance: 5,
    rewardSparks: 300,
    rewardExperience: 200
  }
];

export function generateExplorationEvent(
  randomValue = Math.random() * 100
) {
  let total = 0;

  for (const event of EXPLORATION_EVENTS) {
    total += event.chance;

    if (randomValue < total) {
      return event;
    }
  }

  return null;
}