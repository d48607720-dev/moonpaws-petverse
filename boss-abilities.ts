export type BossAbility = {
  id: string;
  name: string;
  description: string;
  damageMultiplier: number;
  cooldown: number;
};

export const BOSS_ABILITIES: BossAbility[] = [
  {
    id: "moon_blast",
    name: "Moon Blast",
    description: "Мощный взрыв лунной энергии.",
    damageMultiplier: 1.5,
    cooldown: 3
  },
  {
    id: "shadow_wave",
    name: "Shadow Wave",
    description: "Волна тёмной энергии.",
    damageMultiplier: 2,
    cooldown: 4
  },
  {
    id: "celestial_flame",
    name: "Celestial Flame",
    description: "Небесное пламя поражает противников.",
    damageMultiplier: 2.5,
    cooldown: 5
  }
];

export function calculateBossAbilityDamage(
  baseAttack: number,
  ability: BossAbility
) {
  return Math.max(
    1,
    Math.floor(baseAttack * ability.damageMultiplier)
  );
}

export function getBossAbility(id: string) {
  return BOSS_ABILITIES.find(
    ability => ability.id === id
  ) ?? null;
}