export type TradeHistoryEntry = {
  id: string;
  buyerId: string;
  sellerId: string;
  itemName: string;
  price: number;
  currency: "sparks" | "tokens";
  completedAt: number;
};

export function createTradeHistoryEntry(
  buyerId: string,
  sellerId: string,
  itemName: string,
  price: number,
  currency: "sparks" | "tokens"
): TradeHistoryEntry {
  if (!buyerId || !sellerId || !itemName) {
    throw new Error("Missing transaction information");
  }

  if (!Number.isSafeInteger(price) || price <= 0) {
    throw new Error("Invalid transaction price");
  }

  return {
    id: crypto.randomUUID(),
    buyerId,
    sellerId,
    itemName,
    price,
    currency,
    completedAt: Date.now()
  };
}

export function getPlayerTradeHistory(
  history: TradeHistoryEntry[],
  playerId: string
) {
  return history
    .filter(entry =>
      entry.buyerId === playerId ||
      entry.sellerId === playerId
    )
    .sort((a, b) => b.completedAt - a.completedAt);
}