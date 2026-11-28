import type { Guild, GuildMember } from "./guilds.js";

export function addGuildMember(
  guild: Guild,
  member: GuildMember
): Guild {
  if (guild.members.some(
    item => item.playerId === member.playerId
  )) {
    throw new Error("Player is already in this guild");
  }

  if (guild.members.length >= guild.level * 5 + 10) {
    throw new Error("Guild has reached its member limit");
  }

  if (!member.playerId) {
    throw new Error("Player ID is required");
  }

  return {
    ...guild,
    members: [...guild.members, member]
  };
}

export function removeGuildMember(
  guild: Guild,
  playerId: string
): Guild {
  const member = guild.members.find(
    item => item.playerId === playerId
  );

  if (!member) {
    throw new Error("Guild member not found");
  }

  if (member.role === "leader") {
    throw new Error("Guild leader cannot leave without transferring leadership");
  }

  return {
    ...guild,
    members: guild.members.filter(
      item => item.playerId !== playerId
    )
  };
}

export function changeMemberRole(
  guild: Guild,
  playerId: string,
  role: "officer" | "member"
): Guild {
  return {
    ...guild,
    members: guild.members.map(member =>
      member.playerId === playerId
        ? { ...member, role }
        : member
    )
  };
}