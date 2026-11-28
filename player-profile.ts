export type PlayerProfile = {
  id: string;
  username: string;
  displayName: string;
  level: number;
  experience: number;
  rating: number;
  wins: number;
  losses: number;
  petsCollected: number;
  achievements: number;
};

export function getProfileStatistics(
  profile: PlayerProfile
) {
  const totalBattles = profile.wins + profile.losses;

  return {
    totalBattles,
    winRate: totalBattles > 0
      ? Math.round(profile.wins / totalBattles * 100)
      : 0,
    petsCollected: profile.petsCollected,
    achievements: profile.achievements,
    rank: profile.rating
  };
}