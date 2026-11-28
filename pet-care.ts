export function feedPet(hp: number, maxHp: number) {
  const healed = Math.min(15, Math.max(0, maxHp - hp));

  return {
    hp: Math.min(maxHp, hp + 15),
    healed
  };
}

export function calculatePetStats(
  baseHp: number,
  baseAttack: number,
  level: number
) {
  const safeLevel = Math.max(1, level);

  return {
    maxHp: baseHp + (safeLevel - 1) * 4,
    attack: baseAttack + (safeLevel - 1) * 2
  };
}