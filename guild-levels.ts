export function guildExperienceRequired(level: number) {
  return level * 1000;
}

export function addGuildExperience(
  currentLevel: number,
  currentExperience: number,
  amount: number
) {
  let level = Math.max(1, currentLevel);
  let experience = Math.max(0, currentExperience)
    + Math.max(0, amount);

  while (
    level < 50 &&
    experience >= guildExperienceRequired(level)
  ) {
    experience -= guildExperienceRequired(level);
    level++;
  }

  if (level >= 50) {
    experience = Math.min(
      experience,
      guildExperienceRequired(level) - 1
    );
  }

  return {
    level,
    experience,
    nextLevelXp: guildExperienceRequired(level)
  };
}

export function getGuildBenefits(level: number) {
  return {
    memberLimit: 10 + Math.max(1, level) * 5,
    questBonus: Math.min(50, Math.max(0, level - 1) * 2),
    treasuryBonus: Math.max(0, level - 1) * 5
  };
}