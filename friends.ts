export type Friend = {
  id: string;
  username: string;
  level: number;
  online: boolean;
};

export type FriendRequest = {
  from: string;
  to: string;
  createdAt: number;
};

export function createFriendRequest(
  from: string,
  to: string
): FriendRequest | null {
  if (!from || !to || from === to) {
    return null;
  }

  return {
    from,
    to,
    createdAt: Date.now()
  };
}

export function addFriend(
  friends: Friend[],
  friend: Friend
): Friend[] {
  if (friends.some(item => item.id === friend.id)) {
    return friends;
  }

  return [...friends, friend];
}

export function removeFriend(
  friends: Friend[],
  friendId: string
): Friend[] {
  return friends.filter(friend => friend.id !== friendId);
}