import { useQuery } from 'convex/react';
import { api } from '@/lib/convex';
import { Profile } from '../types';

export const useProfile = () => {
  const profile = useQuery(api.profiles.getProfile) as Profile | undefined | null;

  const error = profile instanceof Error ? profile : null;

  return {
    profile,
    isLoading: profile === undefined,
    error,
  };
};