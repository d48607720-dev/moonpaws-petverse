export type RaidParticipant = {
  playerId: string;
  username: string;
  damage: number;
  joinedAt: number;
};

export type Raid = {
  id: string;
  bossId: string;
  bossHp: number;
  remainingHp: number;
  status: "waiting" | "active" | "completed" | "failed";
  participants: RaidParticipant[];
  createdAt: number;
};

export function createRaid(
  bossId: string,
  bossHp: number
): Raid {
  if (!bossId || !Number.isSafeInteger(bossHp) || bossHp <= 0) {
    throw new Error("Invalid boss configuration");
  }

  return {
    id: crypto.randomUUID(),
    bossId,
    bossHp,
    remainingHp: bossHp,
    status: "waiting",
    participants: [],
    createdAt: Date.now()
  };
}

export function joinRaid(
  raid: Raid,
  playerId: string,
  username: string
): Raid {
  if (raid.status !== "waiting" && raid.status !== "active") {
    throw new Error("Raid is not accepting participants");
  }

  if (!playerId || raid.participants.some(
    player => player.playerId === playerId
  )) {
    throw new Error("Invalid or duplicate participant");
  }

  if (raid.participants.length >= 10) {
    throw new Error("Raid is full");
  }

  return {
    ...raid,
    status: "active",
    participants: [
      ...raid.participants,
      {
        playerId,
        username,
        damage: 0,
        joinedAt: Date.now()
      }
    ]
  };
}

export function finishRaid(raid: Raid): Raid {
  return {
    ...raid,
    status: raid.remainingHp <= 0
      ? "completed"
      : "failed"
  };
}