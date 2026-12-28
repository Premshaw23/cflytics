import { describe, expect, it } from "vitest";
import type { CFProblem, OfficialSubmission, PracticeSubmission } from "@/types";
import { distinctOfficialSolves, recommendedProblems } from "./solves";

const problem: CFProblem = { contestId: 123, index: "A1", name: "Practice", type: "PROGRAMMING", rating: 1200, tags: ["math"] };
const other: CFProblem = { ...problem, index: "B" };
const common = {
  problem, contestId: 123, creationTimeSeconds: 100, relativeTimeSeconds: 0,
  author: { members: [{ handle: "test" }], participantType: "PRACTICE", ghost: false },
  programmingLanguage: "Python", testset: "TESTS", passedTestCount: 2,
  timeConsumptionMillis: 1, memoryConsumptionBytes: 100
};
const practice: PracticeSubmission = { ...common, source: "local", id: "local-1", verdict: "AC" };
const accepted: OfficialSubmission = { ...common, source: "codeforces", id: 1, verdict: "OK" };
describe("official solved problems", () => {
  it("does not treat a local pass (including legacy OK) as a solve or remove its recommendation", () => {
    expect(distinctOfficialSolves([practice, { ...practice, verdict: "OK" }])).toHaveLength(0);
    expect(recommendedProblems([problem, other], [practice], 1200)).toEqual([problem, other]);
  });
  it("counts repeated official accepts once and excludes only the official solve from recommendations", () => {
    const history = [practice, accepted, { ...accepted, id: 2, creationTimeSeconds: 200 }];
    expect(distinctOfficialSolves(history)).toEqual([accepted]);
    expect(recommendedProblems([problem, other], history, 1200)).toEqual([other]);
  });
  it("keeps verdict failures and different problem indices distinct", () => {
    expect(distinctOfficialSolves([accepted, { ...accepted, id: 2, problem: other }, { ...accepted, id: 3, verdict: "WRONG_ANSWER" }])).toHaveLength(2);
  });
});
