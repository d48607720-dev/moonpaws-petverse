export const RARE_FORMS = [
  {
    id: "normal",
    name: "Обычная форма",
    chance: 85,
    multiplier: 1
  },
  {
    id: "shiny",
    name: "Shiny",
    chance: 10,
    multiplier: 1.3
  },
  {
    id: "lunar",
    name: "Lunar",
    chance: 4,
    multiplier: 1.6
  },
  {
    id: "celestial",
    name: "Celestial",
    chance: 1,
    multiplier: 2
  }
] as const;

export function generateRareForm() {
  const roll = Math.random() * 100;
  let total = 0;

  for (const form of RARE_FORMS) {
    total += form.chance;

    if (roll < total) {
      return form;
    }
  }

  return RARE_FORMS[0];
}