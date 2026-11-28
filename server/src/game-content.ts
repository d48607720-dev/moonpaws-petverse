
export type Element =
  | "Flame" | "Tide" | "Leaf" | "Thunder" | "Stone"
  | "Wind" | "Shadow" | "Radiance" | "Metal";

export type Rarity =
  | "Common" | "Uncommon" | "Rare"
  | "Epic" | "Legendary" | "Mythic";

export const SPECIES = [
  { id: "pixi", name: "Пикси", element: "Leaf", rarity: "Common", description: "Хранитель молодых ростков.", hp: 28, attack: 7 },
  { id: "tlets", name: "Тлетс", element: "Tide", rarity: "Common", description: "Житель лунных ручьёв.", hp: 32, attack: 6 },
  { id: "kapel", name: "Капель", element: "Tide", rarity: "Uncommon", description: "Собирает росу и лечит союзников.", hp: 38, attack: 8 },
  { id: "iskrik", name: "Искрик", element: "Thunder", rarity: "Uncommon", description: "Быстрый комочек энергии.", hp: 30, attack: 11 },
  { id: "kremen", name: "Кремень", element: "Stone", rarity: "Rare", description: "Защитник каменных троп.", hp: 52, attack: 10 },
  { id: "puhovey", name: "Пуховей", element: "Wind", rarity: "Rare", description: "Дух серебряных облаков.", hp: 36, attack: 13 },
  { id: "mohlik", name: "Мохлик", element: "Leaf", rarity: "Rare", description: "Исследователь древних рощ.", hp: 46, attack: 12 },
  { id: "sumerek", name: "Сумерек", element: "Shadow", rarity: "Epic", description: "Появляется в ночном тумане.", hp: 48, attack: 17 },
  { id: "lyumi", name: "Люми", element: "Radiance", rarity: "Epic", description: "Светлый спутник.", hp: 50, attack: 16 },
  { id: "shesteren", name: "Шестерён", element: "Metal", rarity: "Epic", description: "Мастер древних механизмов.", hp: 58, attack: 15 },
  { id: "riflik", name: "Рифлик", element: "Flame", rarity: "Legendary", description: "Огненный странник.", hp: 62, attack: 22 },
  { id: "zephirka", name: "Зефирка", element: "Wind", rarity: "Mythic", description: "Легенда небесных островов.", hp: 66, attack: 25 }
] as const;

export const REGIONS = [
  { id: "moonforest", name: "Лунолесье", level: 1, unlocked: true },
  { id: "ashen-edge", name: "Пепельный Край", level: 3, unlocked: false },
  { id: "tide-isles", name: "Приливные Острова", level: 5, unlocked: false },
  { id: "whispering-grove", name: "Шепчущая Роща", level: 7, unlocked: false },
  { id: "cloud-steps", name: "Облачные Ступени", level: 10, unlocked: false },
  { id: "old-workshop", name: "Старая Мастерская", level: 12, unlocked: false },
  { id: "radiant-sanctum", name: "Сияющее Святилище", level: 15, unlocked: false }
] as const;

export const QUESTS = [
  {
    id: "meet-lyumi",
    title: "Первое знакомство",
    description: "Познакомься со своим спутником.",
    rewardSparks: 20,
    rewardTokens: 10,
    rewardXp: 25
  },
  {
    id: "explore-moonforest",
    title: "Следопыт Лунолесья",
    description: "Исследуй первую локацию.",
    rewardSparks: 15,
    rewardTokens: 5,
    rewardXp: 20
  },
  {
    id: "first-catch",
    title: "Новый друг",
    description: "Поймай ещё одного питомца.",
    rewardSparks: 25,
    rewardTokens: 10,
    rewardXp: 35
  },
  {
    id: "first-victory",
    title: "Первая победа",
    description: "Выиграй первое сражение.",
    rewardSparks: 20,
    rewardTokens: 10,
    rewardXp: 30
  }
] as const;
