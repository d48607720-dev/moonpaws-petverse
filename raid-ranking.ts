import type { RaidParticipant } from "./raids.js";

export function getRaidRanking(
  participants: RaidParticipant[]
) {
  return [...participants]
    .sort((a, b) => b.damage - a.damage)
    .map((player, index) => ({
      position: index + 1,
      playerId: player.playerId,
      username: player.username,
      damage: player.damage
    }));
}

export function getTopRaidPlayers(
  participants: RaidParticipant[],
  limit = 3
) {
  return getRaidRanking(participants).slice(
    0,
    Math.max(0, limit)
  );
}