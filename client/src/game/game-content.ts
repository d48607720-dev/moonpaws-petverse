
export const CREATURES = [
  { id: "pixi", name: "Пикси", element: "Листва", rarity: "Обычный", emoji: "🌱", hp: 28, attack: 7 },
  { id: "tlets", name: "Тлетс", element: "Вода", rarity: "Обычный", emoji: "💧", hp: 32, attack: 6 },
  { id: "kapel", name: "Капель", element: "Вода", rarity: "Необычный", emoji: "🫧", hp: 38, attack: 8 },
  { id: "iskrik", name: "Искрик", element: "Гром", rarity: "Необычный", emoji: "⚡", hp: 30, attack: 11 },
  { id: "kremen", name: "Кремень", element: "Камень", rarity: "Редкий", emoji: "🪨", hp: 52, attack: 10 },
  { id: "puhovey", name: "Пуховей", element: "Ветер", rarity: "Редкий", emoji: "🌬️", hp: 36, attack: 13 },
  { id: "mohlik", name: "Мохлик", element: "Листва", rarity: "Редкий", emoji: "🍀", hp: 46, attack: 12 },
  { id: "sumerek", name: "Сумерек", element: "Тень", rarity: "Эпический", emoji: "🌘", hp: 48, attack: 17 },
  { id: "lyumi", name: "Люми", element: "Сияние", rarity: "Эпический", emoji: "✨", hp: 50, attack: 16 },
  { id: "shesteren", name: "Шестерён", element: "Металл", rarity: "Эпический", emoji: "⚙️", hp: 58, attack: 15 },
  { id: "riflik", name: "Рифлик", element: "Пламя", rarity: "Легендарный", emoji: "🔥", hp: 62, attack: 22 },
  { id: "zephirka", name: "Зефирка", element: "Ветер", rarity: "Мифический", emoji: "☁️", hp: 66, attack: 25 }
] as const;

export const REGIONS = [
  { id: "moonforest", name: "Лунолесье", description: "Светящиеся поляны и грибные пещеры", level: 1, emoji: "🌙" },
  { id: "ashen-edge", name: "Пепельный Край", description: "Вулканические тропы", level: 3, emoji: "🔥" },
  { id: "tide-isles", name: "Приливные Острова", description: "Коралловые рифы", level: 5, emoji: "🌊" },
  { id: "whispering-grove", name: "Шепчущая Роща", description: "Древние деревья", level: 7, emoji: "🌳" },
  { id: "cloud-steps", name: "Облачные Ступени", description: "Парящие острова", level: 10, emoji: "☁️" },
  { id: "old-workshop", name: "Старая Мастерская", description: "Забытые механизмы", level: 12, emoji: "⚙️" },
  { id: "radiant-sanctum", name: "Сияющее Святилище", description: "Место древнего света", level: 15, emoji: "💫" }
] as const;
