export type GuildQuest = {
  id: string;
  title: string;
  description: string;
  target: number;
  rewardExperience: number;
  rewardSparks: number;
};

export const GUILD_QUESTS: GuildQuest[] = [
  {
    id: "guild_battle_10",
    title: "Командные защитники",
    description: "Вместе выиграйте 10 сражений",
    target: 10,
    rewardExperience: 500,
    rewardSparks: 200
  },
  {
    id: "guild_collect_20",
    title: "Большая коллекция",
    description: "Соберите вместе 20 питомцев",
    target: 20,
    rewardExperience: 700,
    rewardSparks: 300
  },
  {
    id: "guild_explore_5",
    title: "Исследователи Луны",
    description: "Завершите 5 исследований",
    target: 5,
    rewardExperience: 1000,
    rewardSparks: 500
  }
];

export function getGuildQuestProgress(
  progress: number,
  quest: GuildQuest
) {
  const safeProgress = Math.max(0, progress);

  return {
    progress: Math.min(safeProgress, quest.target),
    target: quest.target,
    completed: safeProgress >= quest.target
  };
}