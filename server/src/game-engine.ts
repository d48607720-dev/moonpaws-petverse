
export type Fighter = {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  attack: number;
};

export function xpToNextLevel(level: number): number {
  return 50 + Math.max(0, level - 1) * 35;
}

export function addExperience(
  level: number,
  experience: number,
  gained: number
) {
  let nextLevel = level;
  let nextExperience = experience + gained;
  let levelsGained = 0;

  while (nextExperience >= xpToNextLevel(nextLevel)) {
    nextExperience -= xpToNextLevel(nextLevel);
    nextLevel++;
    levelsGained++;
  }

  return {
    level: nextLevel,
    experience: nextExperience,
    levelsGained
  };
}

export function simulateBattle(
  player: Fighter,
  enemy: Fighter
) {
  let playerHp = player.hp;
  let enemyHp = enemy.hp;
  let rounds = 0;
  const log: string[] = [];

  while (playerHp > 0 && enemyHp > 0 && rounds < 30) {
    rounds++;

    const playerDamage = Math.max(
      1,
      player.attack + Math.floor(Math.random() * 5) - 2
    );

    enemyHp = Math.max(0, enemyHp - playerDamage);
    log.push(`${player.name} наносит ${playerDamage} урона.`);

    if (enemyHp <= 0) break;

    const enemyDamage = Math.max(
      1,
      enemy.attack + Math.floor(Math.random() * 5) - 2
    );

    playerHp = Math.max(0, playerHp - enemyDamage);
    log.push(`${enemy.name} наносит ${enemyDamage} урона.`);
  }

  const won = enemyHp <= 0 && playerHp > 0;

  return {
    won,
    rounds,
    playerHp,
    enemyHp,
    xp: won ? 20 + enemy.level * 5 : 5,
    sparks: won ? 8 + enemy.level * 2 : 2,
    log
  };
}
