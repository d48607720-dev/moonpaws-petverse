import type { PlayerRating } from "./player-rating.js";

export function createLeaderboard(
  players: PlayerRating[]
) {
  return [...players]
    .sort((a, b) => b.rating - a.rating)
    .map((player, index) => ({
      position: index + 1,
      playerId: player.playerId,
      username: player.username,
      rating: player.rating,
      wins: player.wins,
      losses: player.losses
    }));
}

export function getTopPlayers(
  players: PlayerRating[],
  limit = 10
) {
  return createLeaderboard(players).slice(
    0,
    Math.max(0, limit)
  );
}