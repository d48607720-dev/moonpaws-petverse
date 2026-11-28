
import { REGIONS } from "./game-content";

export function getRegionStatus(regionId: string, playerLevel: number) {
  const region = REGIONS.find(item => item.id === regionId);

  if (!region) {
    return {
      exists: false,
      unlocked: false,
      message: "Регион не найден"
    };
  }

  const unlocked = playerLevel >= region.level;

  return {
    exists: true,
    unlocked,
    requiredLevel: region.level,
    message: unlocked
      ? "Регион открыт"
      : `Откроется на ${region.level} уровне`
  };
}
