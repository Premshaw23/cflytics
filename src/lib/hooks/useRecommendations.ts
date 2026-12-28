import { useMemo } from 'react';
import { useUserData } from './useUserData';
import { useProblems } from './useProblems';
import { recommendedProblems } from '@/lib/utils/solves';

interface UseRecommendationsProps {
  handle: string;
  tag?: string | null;
}

export function useRecommendations({ handle, tag }: UseRecommendationsProps) {
  const { userInfo, userStatus, isLoading: isUserLoading } = useUserData({ handle, enabled: !!handle });
  const { data: problemData, isLoading: isProblemsLoading } = useProblems();

  const recommendations = useMemo(() => {
    if (!userInfo.data || !userStatus.data || !problemData?.problems) return [];

    const userRating = userInfo.data.rating || 1200;
    return recommendedProblems(problemData.problems, userStatus.data, userRating, tag);
  }, [userInfo.data, userStatus.data, problemData?.problems, tag]);

  return {
    recommendations,
    isLoading: isUserLoading || isProblemsLoading,
    userRating: userInfo.data?.rating,
    isError: userStatus.isError || userInfo.isError,
    refetch: userStatus.refetch
  };
}
