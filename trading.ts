export type TradeOffer = {
  id: string;
  fromPlayerId: string;
  toPlayerId: string;
  offeredPetId: string;
  requestedPetId: string | null;
  offeredSparks: number;
  requestedSparks: number;
  status: "pending" | "accepted" | "rejected" | "cancelled";
  createdAt: number;
};

export function createTradeOffer(
  fromPlayerId: string,
  toPlayerId: string,
  offeredPetId: string,
  requestedPetId: string | null = null,
  offeredSparks = 0,
  requestedSparks = 0
): TradeOffer {
  if (!fromPlayerId || !toPlayerId || !offeredPetId) {
    throw new Error("Missing trade information");
  }

  if (fromPlayerId === toPlayerId) {
    throw new Error("Cannot trade with yourself");
  }

  if (
    !Number.isSafeInteger(offeredSparks) ||
    !Number.isSafeInteger(requestedSparks) ||
    offeredSparks < 0 ||
    requestedSparks < 0
  ) {
    throw new Error("Invalid trade currency");
  }

  if (requestedPetId === offeredPetId) {
    throw new Error("Cannot exchange the same pet");
  }

  return {
    id: crypto.randomUUID(),
    fromPlayerId,
    toPlayerId,
    offeredPetId,
    requestedPetId,
    offeredSparks,
    requestedSparks,
    status: "pending",
    createdAt: Date.now()
  };
}

export function updateTradeStatus(
  trade: TradeOffer,
  status: "accepted" | "rejected" | "cancelled"
): TradeOffer {
  if (trade.status !== "pending") {
    throw new Error("Trade is no longer available");
  }

  return {
    ...trade,
    status
  };
}