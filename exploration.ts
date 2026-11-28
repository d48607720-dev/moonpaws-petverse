export type ExplorationProgress = {
  playerId: string;
  discoveredRegions: string[];
  discoveredLocations: string[];
  totalExplorations: number;
};

export type ExplorationResult = {
  regionId: string;
  discovered: boolean;
  experience: number;
  message: string;
};

export function createExplorationProgress(
  playerId: string
): ExplorationProgress {
  if (!playerId) {
    throw new Error("Player ID is required");
  }

  return {
    playerId,
    discoveredRegions: ["moonforest"],
    discoveredLocations: [],
    totalExplorations: 0
  };
}

export function exploreRegion(
  progress: ExplorationProgress,
  regionId: string
): {
  progress: ExplorationProgress;
  result: ExplorationResult;
} {
  if (!regionId) {
    throw new Error("Region ID is required");
  }

  const discovered = !progress.discoveredRegions.includes(regionId);

  const updatedProgress: ExplorationProgress = {
    ...progress,
    discoveredRegions: discovered
      ? [...progress.discoveredRegions, regionId]
      : progress.discoveredRegions,
    totalExplorations: progress.totalExplorations + 1
  };

  return {
    progress: updatedProgress,
    result: {
      regionId,
      discovered,
      experience: discovered ? 100 : 20,
      message: discovered
        ? "New region discovered!"
        : "You explored this region again."
    }
  };
}