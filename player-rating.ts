export type PlayerRating = {
  playerId: string;
  username: string;
  rating: number;
  wins: number;
  losses: number;
};

export function calculateRating(
  rating: number,
  won: boolean
) {
  const change = won ? 25 : -15;

  return Math.max(0, rating + change);
}

export function getPlayerRank(rating: number) {
  if (rating >= 3000) return "Moon Legend";
  if (rating >= 2500) return "Celestial";
  if (rating >= 2000) return "Diamond";
  if (rating >= 1500) return "Platinum";
  if (rating >= 1000) return "Gold";
  if (rating >= 500) return "Silver";

  return "Bronze";
}