export type MarketplaceListing = {
  id: string;
  sellerId: string;
  petId: string;
  petName: string;
  price: number;
  currency: "sparks" | "tokens";
  status: "active" | "sold" | "cancelled";
  createdAt: number;
};

export function createListing(
  sellerId: string,
  petId: string,
  petName: string,
  price: number,
  currency: "sparks" | "tokens"
): MarketplaceListing {
  if (!sellerId || !petId || !petName.trim()) {
    throw new Error("Missing listing information");
  }

  if (!Number.isSafeInteger(price) || price <= 0) {
    throw new Error("Invalid listing price");
  }

  return {
    id: crypto.randomUUID(),
    sellerId,
    petId,
    petName,
    price,
    currency,
    status: "active",
    createdAt: Date.now()
  };
}

export function cancelListing(
  listing: MarketplaceListing,
  playerId: string
): MarketplaceListing {
  if (listing.sellerId !== playerId) {
    throw new Error("Only seller can cancel listing");
  }

  if (listing.status !== "active") {
    throw new Error("Listing is not active");
  }

  return {
    ...listing,
    status: "cancelled"
  };
}