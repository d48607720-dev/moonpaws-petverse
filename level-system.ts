export function experienceRequired(level: number) {
  return Math.floor(100 * Math.pow(level, 1.5));
}

export function calculateLevel(experience: number) {
  let level = 1;
  let remainingXp = Math.max(0, experience);

  while (remainingXp >= experienceRequired(level)) {
    remainingXp -= experienceRequired(level);
    level++;

    if (level >= 100) break;
  }

  return {
    level,
    remainingXp,
    nextLevelXp: experienceRequired(level)
  };
}

export function addExperience(
  currentExperience: number,
  amount: number
) {
  return calculateLevel(
    Math.max(0, currentExperience + Math.max(0, amount))
  );
}