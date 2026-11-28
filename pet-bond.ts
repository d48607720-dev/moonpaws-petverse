export function increaseBond(currentBond: number, amount: number) {
  return Math.min(100, Math.max(0, currentBond + amount));
}

export function getBondRank(bond: number) {
  if (bond >= 90) return "Soulmate";
  if (bond >= 70) return "Best Friend";
  if (bond >= 40) return "Close Friend";
  if (bond >= 15) return "Friend";

  return "New Companion";
}

export function getBondBonus(bond: number) {
  return {
    experienceBonus: Math.floor(bond / 20) * 2,
    battleBonus: Math.floor(bond / 25)
  };
}