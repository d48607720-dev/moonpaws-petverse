export type Portal = {
  id: string;
  name: string;
  fromRegion: string;
  toRegion: string;
  requiredLevel: number;
  active: boolean;
};

export const PORTALS: Portal[] = [
  {
    id: "moon_gate",
    name: "Moon Gate",
    fromRegion: "moonforest",
    toRegion: "ashen_edge",
    requiredLevel: 5,
    active: true
  },
  {
    id: "crystal_gate",
    name: "Crystal Gate",
    fromRegion: "ashen_edge",
    toRegion: "crystal_caves",
    requiredLevel: 12,
    active: true
  },
  {
    id: "shadow_gate",
    name: "Shadow Gate",
    fromRegion: "crystal_caves",
    toRegion: "shadow_realm",
    requiredLevel: 25,
    active: true
  },
  {
    id: "celestial_gate",
    name: "Celestial Gate",
    fromRegion: "shadow_realm",
    toRegion: "celestial_sanctuary",
    requiredLevel: 40,
    active: true
  }
];

export function getAvailablePortals(
  currentRegion: string,
  playerLevel: number
) {
  return PORTALS.filter(portal =>
    portal.active &&
    portal.fromRegion === currentRegion &&
    playerLevel >= portal.requiredLevel
  );
}

export function travelThroughPortal(
  portalId: string,
  currentRegion: string,
  playerLevel: number
) {
  const portal = PORTALS.find(item => item.id === portalId);

  if (!portal || !portal.active) {
    throw new Error("Portal is unavailable");
  }

  if (portal.fromRegion !== currentRegion) {
    throw new Error("You are not in the portal's region");
  }

  if (playerLevel < portal.requiredLevel) {
    throw new Error("Your level is too low");
  }

  return {
    success: true,
    destination: portal.toRegion
  };
}