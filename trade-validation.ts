import type { TradeOffer } from "./trading.js";

export type TradePlayer = {
  playerId: string;
  sparks: number;
  petIds: string[];
};

export function validateTrade(
  trade: TradeOffer,
  sender: TradePlayer,
  receiver: TradePlayer
) {
  if (trade.status !== "pending") {
    throw new Error("Trade is not pending");
  }

  if (sender.playerId !== trade.fromPlayerId) {
    throw new Error("Invalid sender");
  }

  if (receiver.playerId !== trade.toPlayerId) {
    throw new Error("Invalid receiver");
  }

  if (!sender.petIds.includes(trade.offeredPetId)) {
    throw new Error("Sender does not own offered pet");
  }

  if (
    trade.requestedPetId &&
    !receiver.petIds.includes(trade.requestedPetId)
  ) {
    throw new Error("Receiver does not own requested pet");
  }

  if (sender.sparks < trade.offeredSparks) {
    throw new Error("Sender has insufficient Sparks");
  }

  if (receiver.sparks < trade.requestedSparks) {
    throw new Error("Receiver has insufficient Sparks");
  }

  return true;
}