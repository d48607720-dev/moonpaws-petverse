export type TreasuryTransaction = {
  playerId: string;
  amount: number;
  type: "deposit" | "withdraw";
  createdAt: number;
};

export function depositToTreasury(
  balance: number,
  amount: number
) {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error("Invalid deposit amount");
  }

  return balance + amount;
}

export function withdrawFromTreasury(
  balance: number,
  amount: number
) {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error("Invalid withdrawal amount");
  }

  if (amount > balance) {
    throw new Error("Not enough funds in guild treasury");
  }

  return balance - amount;
}

export function createTreasuryTransaction(
  playerId: string,
  amount: number,
  type: "deposit" | "withdraw"
): TreasuryTransaction {
  if (!playerId || !Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error("Invalid transaction");
  }

  return {
    playerId,
    amount,
    type,
    createdAt: Date.now()
  };
}