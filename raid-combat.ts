import type { Raid } from "./raids.js";

export function applyRaidDamage(
  raid: Raid,
  playerId: string,
  damage: number
): Raid {
  if (raid.status !== "active") {
    throw new Error("Raid is not active");
  }

  if (!Number.isSafeInteger(damage) || damage <= 0) {
    throw new Error("Invalid damage amount");
  }

  const participant = raid.participants.find(
    player => player.playerId === playerId
  );

  if (!participant) {
    throw new Error("Player is not participating in this raid");
  }

  const actualDamage = Math.min(
    damage,
    raid.remainingHp
  );

  return {
    ...raid,
    remainingHp: raid.remainingHp - actualDamage,
    participants: raid.participants.map(player =>
      player.playerId === playerId
        ? {
            ...player,
            damage: player.damage + actualDamage
          }
        : player
    )
  };
}