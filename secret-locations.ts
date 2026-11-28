export type SecretLocation = {
  id: string;
  name: string;
  description: string;
  requiredLevel: number;
  requiredExplorations: number;
};

export const SECRET_LOCATIONS: SecretLocation[] = [
  {
    id: "hidden_grove",
    name: "Hidden Grove",
    description: "Затерянная роща древних существ.",
    requiredLevel: 5,
    requiredExplorations: 10
  },
  {
    id: "crystal_cave",
    name: "Crystal Cave",
    description: "Пещера с редкими лунными кристаллами.",
    requiredLevel: 10,
    requiredExplorations: 25
  },
  {
    id: "forgotten_temple",
    name: "Forgotten Temple",
    description: "Забытый храм древней цивилизации.",
    requiredLevel: 20,
    requiredExplorations: 50
  },
  {
    id: "celestial_sanctuary",
    name: "Celestial Sanctuary",
    description: "Святилище небесных существ.",
    requiredLevel: 35,
    requiredExplorations: 100
  }
];

export function getAvailableSecretLocations(
  level: number,
  explorations: number
) {
  return SECRET_LOCATIONS.filter(location =>
    level >= location.requiredLevel &&
    explorations >= location.requiredExplorations
  );
}

export function isSecretLocationUnlocked(
  locationId: string,
  level: number,
  explorations: number
) {
  return getAvailableSecretLocations(
    level,
    explorations
  ).some(location => location.id === locationId);
}