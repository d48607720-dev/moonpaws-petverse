export type Item = {
  id: string;
  name: string;
  description: string;
  type: "food" | "capture" | "boost" | "material";
};

export const ITEMS: Item[] = [
  {
    id: "moonberry",
    name: "Лунная ягода",
    description: "Восстанавливает здоровье питомца.",
    type: "food"
  },
  {
    id: "star_cookie",
    name: "Звёздное печенье",
    description: "Повышает настроение питомца.",
    type: "food"
  },
  {
    id: "moon_capsule",
    name: "Лунная капсула",
    description: "Помогает поймать дикое существо.",
    type: "capture"
  },
  {
    id: "xp_crystal",
    name: "Кристалл опыта",
    description: "Даёт дополнительный опыт.",
    type: "boost"
  },
  {
    id: "ancient_fragment",
    name: "Древний осколок",
    description: "Редкий материал для улучшений.",
    type: "material"
  }
];