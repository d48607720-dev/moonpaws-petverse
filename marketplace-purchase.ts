import type { MarketplaceListing } from "./marketplace.js";

export type BuyerWallet = {
  playerId: string;
  sparks: number;
  tokens: number;
};

export function validatePurchase(
  listing: MarketplaceListing,
  buyer: BuyerWallet
) {
  if (listing.status !== "active") {
    throw new Error("Listing is no longer available");
  }

  if (listing.sellerId === buyer.playerId) {
    throw new Error("Cannot buy your own listing");
  }

  const balance = listing.currency === "sparks"
    ? buyer.sparks
    : buyer.tokens;

  if (balance < listing.price) {
    throw new Error("Insufficient funds");
  }

  return true;
}

export function calculatePurchaseBalance(
  buyer: BuyerWallet,
  listing: MarketplaceListing
): BuyerWallet {
  validatePurchase(listing, buyer);

  return {
    ...buyer,
    [listing.currency]:
      buyer[listing.currency] - listing.price
  };
}