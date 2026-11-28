export type GuildRole = "leader" | "officer" | "member";

export type GuildMember = {
  playerId: string;
  username: string;
  role: GuildRole;
  joinedAt: number;
  contribution: number;
};

export type Guild = {
  id: string;
  name: string;
  description: string;
  level: number;
  experience: number;
  treasury: number;
  members: GuildMember[];
  createdAt: number;
};

export function createGuild(
  leaderId: string,
  username: string,
  name: string,
  description = ""
): Guild {
  const cleanName = name.trim();

  if (!leaderId || !cleanName || cleanName.length < 3) {
    throw new Error("Guild name must contain at least 3 characters");
  }

  if (cleanName.length > 24) {
    throw new Error("Guild name is too long");
  }

  return {
    id: crypto.randomUUID(),
    name: cleanName,
    description: description.slice(0, 200),
    level: 1,
    experience: 0,
    treasury: 0,
    members: [
      {
        playerId: leaderId,
        username,
        role: "leader",
        joinedAt: Date.now(),
        contribution: 0
      }
    ],
    createdAt: Date.now()
  };
}

export function getGuildMemberCount(guild: Guild) {
  return guild.members.length;
}

export function getGuildMember(
  guild: Guild,
  playerId: string
) {
  return guild.members.find(
    member => member.playerId === playerId
  ) ?? null;
}