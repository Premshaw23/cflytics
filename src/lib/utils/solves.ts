import type { CFProblem, CFSubmission, SubmissionHistoryEntry } from "@/types";

export function problemKey(problem: CFProblem): string {
  const group = problem.contestId ?? (problem.problemsetName ? `set:${problem.problemsetName}` : `name:${problem.name}`);
  return `${group}-${problem.index.toUpperCase()}`;
}

// Only Codeforces accepts count as official solves. Keep the first accepted
// submission per problem so repeats don't inflate totals or reset solve dates.
export function distinctOfficialSolves(submissions: readonly (CFSubmission | SubmissionHistoryEntry)[]): CFSubmission[] {
  const solved = new Map<string, CFSubmission>();
  for (const sub of submissions) {
    if ("source" in sub && sub.source === "local") continue;
    if (sub.verdict !== "OK") continue;
    const key = problemKey(sub.problem);
    const existing = solved.get(key);
    if (!existing || sub.creationTimeSeconds < existing.creationTimeSeconds) {
      solved.set(key, sub);
    }
  }
  return [...solved.values()].sort((a, b) => b.creationTimeSeconds - a.creationTimeSeconds);
}

export function recommendedProblems(problems: readonly CFProblem[], submissions: readonly (CFSubmission | SubmissionHistoryEntry)[], rating: number, tag?: string | null): CFProblem[] {
  const solved = new Set(distinctOfficialSolves(submissions).map(sub => problemKey(sub.problem)));
  return problems.filter(problem =>
    !solved.has(problemKey(problem)) &&
    !!problem.rating &&
    problem.rating >= rating &&
    problem.rating <= rating + 300 &&
    (!tag || problem.tags.includes(tag))
  ).slice(0, 50);
}
