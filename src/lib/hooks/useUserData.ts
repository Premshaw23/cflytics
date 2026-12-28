import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { CFUser, CFRatingChange, SubmissionHistoryResponse, OfficialSubmission } from "@/types";

interface UseUserDataProps {
  handle: string;
  enabled?: boolean;
}

export function useUserData({ handle, enabled = true }: UseUserDataProps) {
  // Fetch user info
  const userInfo = useQuery({
    queryKey: ["user", "info", handle],
    queryFn: async (): Promise<CFUser[]> => {
      const response = await fetch(`/api/codeforces/user?handles=${handle}`);
      if (!response.ok) throw new Error("Failed to fetch user info");
      return response.json();
    },
    enabled: !!handle && enabled,
    refetchInterval: (() => {
      if (typeof window === 'undefined') return undefined;
      const saved = localStorage.getItem("cflytics_refresh_interval");
      if (!saved || saved === "0") return undefined;
      return parseInt(saved) * 60 * 1000;
    })(),
  });

  // Fetch rating history
  const ratingHistory = useQuery({
    queryKey: ["user", "rating", handle],
    queryFn: async (): Promise<CFRatingChange[]> => {
      // Create a direct API call or use the route (we need to make sure we have this route)
      const response = await fetch(`/api/codeforces/rating?handle=${handle}`);
      if (!response.ok) throw new Error("Failed to fetch rating history");
      return response.json();
    },
    enabled: !!handle && enabled,
    refetchInterval: (() => {
      if (typeof window === 'undefined') return undefined;
      const saved = localStorage.getItem("cflytics_refresh_interval");
      if (!saved || saved === "0") return undefined;
      return parseInt(saved) * 60 * 1000;
    })(),
  });

  // Fetch submissions (user status)
  const userStatus = useQuery({
    queryKey: ["user", "status", handle],
    queryFn: async (): Promise<SubmissionHistoryResponse> => {
      const response = await fetch(`/api/analytics/submissions?handle=${encodeURIComponent(handle)}`);
      if (!response.ok) throw new Error("Failed to fetch submissions");
      return response.json();
    },
    enabled: !!handle && enabled,
    refetchInterval: (() => {
      if (typeof window === 'undefined') return undefined;
      const saved = localStorage.getItem("cflytics_refresh_interval");
      if (!saved || saved === "0") return undefined;
      return parseInt(saved) * 60 * 1000;
    })(),
  });

  const officialSubmissions = useMemo(() => userStatus.data?.officialHistoryAvailable
    ? userStatus.data.submissions.filter((sub): sub is OfficialSubmission => sub.source === "codeforces")
    : undefined, [userStatus.data]);
  const officialHistoryUnavailable = userStatus.data?.officialHistoryAvailable === false;

  return {
    userInfo: {
      data: userInfo.data?.[0],
      isLoading: userInfo.isLoading,
      isError: userInfo.isError,
      error: userInfo.error,
    },
    ratingHistory: {
      data: ratingHistory.data,
      isLoading: ratingHistory.isLoading,
      isError: ratingHistory.isError,
      error: ratingHistory.error,
    },
    userStatus: {
      data: officialSubmissions,
      isLoading: userStatus.isLoading,
      isError: userStatus.isError || officialHistoryUnavailable,
      error: officialHistoryUnavailable ? new Error("Codeforces history unavailable") : userStatus.error,
      refetch: userStatus.refetch
    },
    submissionHistory: {
      data: userStatus.data?.submissions,
      officialHistoryAvailable: userStatus.data?.officialHistoryAvailable,
      isLoading: userStatus.isLoading,
      isError: userStatus.isError,
      refetch: userStatus.refetch
    },
    isLoading: userInfo.isLoading || ratingHistory.isLoading || userStatus.isLoading,
  };
}
