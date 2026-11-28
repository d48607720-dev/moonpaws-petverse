export type PvPInvitation = {
  id: string;
  fromPlayerId: string;
  toPlayerId: string;
  status: "pending" | "accepted" | "rejected" | "expired";
  createdAt: number;
};

export function createPvPInvitation(
  fromPlayerId: string,
  toPlayerId: string
): PvPInvitation {
  if (!fromPlayerId || !toPlayerId) {
    throw new Error("Player IDs are required");
  }

  if (fromPlayerId === toPlayerId) {
    throw new Error("Cannot challenge yourself");
  }

  return {
    id: crypto.randomUUID(),
    fromPlayerId,
    toPlayerId,
    status: "pending",
    createdAt: Date.now()
  };
}

export function updateInvitation(
  invitation: PvPInvitation,
  status: "accepted" | "rejected"
): PvPInvitation {
  if (invitation.status !== "pending") {
    throw new Error("Invitation is no longer pending");
  }

  return {
    ...invitation,
    status
  };
}