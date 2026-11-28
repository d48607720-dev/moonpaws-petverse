export type WeatherType =
  | "clear"
  | "rain"
  | "moonlight"
  | "storm"
  | "snow"
  | "meteor_shower";

export type WeatherEffect = {
  type: WeatherType;
  name: string;
  description: string;
  experienceMultiplier: number;
  catchBonus: number;
  affectedElements: string[];
};

export const WEATHER_TYPES: WeatherEffect[] = [
  {
    type: "clear",
    name: "Clear Sky",
    description: "A peaceful day in the world.",
    experienceMultiplier: 1,
    catchBonus: 0,
    affectedElements: []
  },
  {
    type: "rain",
    name: "Gentle Rain",
    description: "Water creatures become more active.",
    experienceMultiplier: 1.1,
    catchBonus: 8,
    affectedElements: ["Tide"]
  },
  {
    type: "moonlight",
    name: "Moonlight",
    description: "The moon strengthens magical creatures.",
    experienceMultiplier: 1.2,
    catchBonus: 10,
    affectedElements: ["Shadow", "Radiance"]
  },
  {
    type: "storm",
    name: "Thunderstorm",
    description: "Thunder creatures gain extra energy.",
    experienceMultiplier: 1.15,
    catchBonus: 8,
    affectedElements: ["Thunder"]
  },
  {
    type: "snow",
    name: "Snowfall",
    description: "The world becomes calm and mysterious.",
    experienceMultiplier: 1.1,
    catchBonus: 8,
    affectedElements: ["Wind", "Stone"]
  },
  {
    type: "meteor_shower",
    name: "Meteor Shower",
    description: "Rare celestial energy appears.",
    experienceMultiplier: 1.5,
    catchBonus: 15,
    affectedElements: ["Radiance", "Flame"]
  }
];

export function getWeather(type: WeatherType): WeatherEffect {
  const weather = WEATHER_TYPES.find(item => item.type === type);

  if (!weather) {
    throw new Error("Weather type not found");
  }

  return weather;
}

export function generateRandomWeather(
  randomValue = Math.random()
): WeatherEffect {
  if (randomValue < 0 || randomValue >= 1) {
    throw new Error("Random value must be between 0 and 1");
  }

  const index = Math.floor(randomValue * WEATHER_TYPES.length);

  return WEATHER_TYPES[index];
}

export function calculateWeatherExperience(
  baseExperience: number,
  weather: WeatherEffect
): number {
  if (!Number.isFinite(baseExperience) || baseExperience < 0) {
    throw new Error("Invalid experience value");
  }

  return Math.floor(
    baseExperience * weather.experienceMultiplier
  );
}

export function getWeatherCatchBonus(
  weather: WeatherEffect,
  creatureElement: string
): number {
  return weather.affectedElements.includes(creatureElement)
    ? weather.catchBonus
    : 0;
}