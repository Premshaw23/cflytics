import type { CFSubmission, OfficialSubmission } from "@/types";

export async function fetchOfficialSubmissions(handle: string): Promise<OfficialSubmission[] | null> {
  try {
    const params = new URLSearchParams({ handle });
    const response = await fetch(`https://codeforces.com/api/user.status?${params}`, { cache: "no-store" });
    if (!response.ok) return null;
    const data = await response.json();
    if (data.status !== "OK" || !Array.isArray(data.result)) return null;
    return (data.result as CFSubmission[]).map(sub => ({ ...sub, source: "codeforces" as const }));
  } catch (error) {
    console.error("Failed to fetch official Codeforces history:", error);
    return null;
  }
}
