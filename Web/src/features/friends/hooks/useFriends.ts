import { useQuery } from 'convex/react';
import { useAuth } from '@clerk/nextjs';
import { api } from '@/lib/convex';
import type { Friend } from '../types';

export const useFriends = () => {
  const { isSignedIn } = useAuth();

  const friendsData = useQuery(
    api.friends.getFriendsList,
    isSignedIn ? {} : 'skip'
  );

  const friendsList = friendsData?.friends ?? [];

  const friends: Friend[] = friendsList.map((friendData: any) => ({
    _id: friendData._id,
    username: friendData.username,
    firstName: friendData.firstName,
    lastName: friendData.lastName,
    avatarUrl: friendData.avatarUrl,
    friendshipId: friendData.friendshipId,
  }));

  const error = friendsData instanceof Error ? friendsData : null;

  return {
    friends,
    isLoading: friendsData === undefined,
    error,
    totalCount: friendsData?.totalCount ?? 0,
    hasMore: friendsData?.hasMore ?? false,
  };
};
