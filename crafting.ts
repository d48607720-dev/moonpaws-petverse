export type CraftingMaterial = {
  id: string;
  name: string;
};

export type CraftingRecipe = {
  id: string;
  name: string;
  description: string;
  materials: Record<string, number>;
  resultItemId: string;
  resultAmount: number;
  craftingSeconds: number;
};

export const CRAFTING_MATERIALS: CraftingMaterial[] = [
  { id: "moon_dust", name: "Moon Dust" },
  { id: "crystal_shard", name: "Crystal Shard" },
  { id: "shadow_essence", name: "Shadow Essence" },
  { id: "star_fragment", name: "Star Fragment" },
  { id: "ancient_wood", name: "Ancient Wood" }
];

export const CRAFTING_RECIPES: CraftingRecipe[] = [
  {
    id: "moon_potion",
    name: "Moon Potion",
    description: "A potion that restores creature health.",
    materials: {
      moon_dust: 3,
      ancient_wood: 1
    },
    resultItemId: "moon_potion",
    resultAmount: 1,
    craftingSeconds: 10
  },
  {
    id: "crystal_charm",
    name: "Crystal Charm",
    description: "A charm filled with crystal energy.",
    materials: {
      crystal_shard: 4,
      moon_dust: 2
    },
    resultItemId: "crystal_charm",
    resultAmount: 1,
    craftingSeconds: 30
  },
  {
    id: "shadow_orb",
    name: "Shadow Orb",
    description: "An orb containing mysterious shadow energy.",
    materials: {
      shadow_essence: 3,
      star_fragment: 1
    },
    resultItemId: "shadow_orb",
    resultAmount: 1,
    craftingSeconds: 60
  }
];

export type MaterialInventory = Record<string, number>;

export function canCraft(
  recipeId: string,
  inventory: MaterialInventory
): boolean {
  const recipe = CRAFTING_RECIPES.find(
    item => item.id === recipeId
  );

  if (!recipe) return false;

  return Object.entries(recipe.materials).every(
    ([materialId, required]) =>
      Number.isInteger(inventory[materialId]) &&
      inventory[materialId] >= required
  );
}

export function craftItem(
  recipeId: string,
  inventory: MaterialInventory
) {
  const recipe = CRAFTING_RECIPES.find(
    item => item.id === recipeId
  );

  if (!recipe) {
    throw new Error("Crafting recipe not found");
  }

  if (!canCraft(recipeId, inventory)) {
    throw new Error("Not enough crafting materials");
  }

  const updatedInventory = { ...inventory };

  for (const [materialId, required] of Object.entries(
    recipe.materials
  )) {
    updatedInventory[materialId] -= required;
  }

  return {
    inventory: updatedInventory,
    craftedItem: {
      itemId: recipe.resultItemId,
      amount: recipe.resultAmount
    },
    craftingSeconds: recipe.craftingSeconds
  };
}