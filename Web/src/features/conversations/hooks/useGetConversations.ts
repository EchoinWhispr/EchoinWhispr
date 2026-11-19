import { useQuery } from 'convex/react';
import { api } from '@/lib/convex';

export const useGetConversations = () => {
  const conversations = useQuery(api.conversations.getActiveConversations, {
    paginationOpts: { numItems: 200, cursor: null }
  });

  const error = conversations instanceof Error ? conversations : null;

  return {
    conversations: conversations || [],
    isLoading: conversations === undefined,
    error,
  };
};
