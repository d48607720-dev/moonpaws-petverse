export type ItemListing = {
  id: string;
  sellerId: string;
  itemId: string;
  quantity: number;
  pricePerItem: number;
  currency: "sparks" | "tokens";
  status: "active" | "sold" | "cancelled";
  createdAt: number;
};

export function createItemListing(
  sellerId: string,
  itemId: string,
  quantity: number,
  pricePerItem: number,
  currency: "sparks" | "tokens"
): ItemListing {
  if (!sellerId || !itemId) {
    throw new Error("Missing item information");
  }

  if (
    !Number.isSafeInteger(quantity) ||
    !Number.isSafeInteger(pricePerItem) ||
    quantity <= 0 ||
    pricePerItem <= 0
  ) {
    throw new Error("Invalid item quantity or price");
  }

  return {
    id: crypto.randomUUID(),
    sellerId,
    itemId,
    quantity,
    pricePerItem,
    currency,
    status: "active",
    createdAt: Date.now()
  };
}

export function getTotalItemPrice(listing: ItemListing) {
  return listing.quantity * listing.pricePerItem;
}