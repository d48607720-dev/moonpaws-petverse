export type PvPPet = {
  name: string;
  level: number;
  hp: number;
  attack: number;
  defense: number;
  speed: number;
};

export type PvPResult = {
  winner: "player1" | "player2" | "draw";
  turns: number;
  player1RemainingHp: number;
  player2RemainingHp: number;
};

export function simulatePvP(
  player1: PvPPet,
  player2: PvPPet
): PvPResult {
  let hp1 = Math.max(0, player1.hp);
  let hp2 = Math.max(0, player2.hp);

  const first = player1.speed >= player2.speed ? 1 : 2;
  let turns = 0;

  while (hp1 > 0 && hp2 > 0 && turns < 50) {
    turns++;

    if ((turns % 2 === 1 && first === 1) ||
        (turns % 2 === 0 && first === 2)) {
      const damage = Math.max(
        1,
        player1.attack - player2.defense * 0.5
      );

      hp2 = Math.max(0, hp2 - damage);
    } else {
      const damage = Math.max(
        1,
        player2.attack - player1.defense * 0.5
      );

      hp1 = Math.max(0, hp1 - damage);
    }
  }

  let winner: PvPResult["winner"] = "draw";

  if (hp1 > hp2) winner = "player1";
  if (hp2 > hp1) winner = "player2";

  return {
    winner,
    turns,
    player1RemainingHp: Math.ceil(hp1),
    player2RemainingHp: Math.ceil(hp2)
  };
}