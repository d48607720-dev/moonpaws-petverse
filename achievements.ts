export const ACHIEVEMENTS = [
  {
    id: "first_pet",
    title: "Первый друг",
    description: "Поймай первого питомца",
    target: 1,
    rewardSparks: 30,
    rewardTokens: 5
  },
  {
    id: "collector_5",
    title: "Коллекционер",
    description: "Собери 5 питомцев",
    target: 5,
    rewardSparks: 100,
    rewardTokens: 15
  },
  {
    id: "collector_12",
    title: "Хранитель MoonDex",
    description: "Собери 12 видов",
    target: 12,
    rewardSparks: 300,
    rewardTokens: 50
  },
  {
    id: "warrior_10",
    title: "Воин Лунолесья",
    description: "Победи в 10 сражениях",
    target: 10,
    rewardSparks: 150,
    rewardTokens: 20
  },
  {
    id: "level_10",
    title: "Путь исследователя",
    description: "Достигни 10 уровня",
    target: 10,
    rewardSparks: 200,
    rewardTokens: 30
  }
] as const;