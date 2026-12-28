// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";

const db = vi.hoisted(() => ({
  user: { findUnique: vi.fn() },
  submission: { findMany: vi.fn() }
}));
vi.mock("@/lib/db/prisma", () => ({ default: db }));
vi.mock("@/lib/auth/session", () => ({ getAuthSession: async () => ({ user: { id: "user-1" } }) }));
beforeEach(() => {
  db.user.findUnique.mockResolvedValue({ handle: "test" });
  db.submission.findMany.mockResolvedValue([{ problemId: "123A1", verdict: "AC" }]);
});
afterEach(() => vi.unstubAllGlobals());
const request = () => new NextRequest("http://localhost/api/user/problems-status");
describe("problem status", () => {
  it("marks a local pass as practice/attempted, not solved", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "OK", result: [] }))));
    expect(await (await GET(request())).json()).toEqual({
      solvedIds: [], attemptedIds: ["123A1"], passedPracticeIds: ["123A1"], officialHistoryAvailable: true
    });
  });
  it("deduplicates official accepts, retaining local practice history", async () => {
    const sub = { id: 1, verdict: "OK", creationTimeSeconds: 10, problem: { contestId: 123, index: "A1" } };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "OK", result: [sub, { ...sub, id: 2 }] }))));
    expect(await (await GET(request())).json()).toEqual({
      solvedIds: ["123A1"], attemptedIds: [], passedPracticeIds: ["123A1"], officialHistoryAvailable: true
    });
  });
  it("reports unavailable official status rather than claiming no official solves", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "FAILED" }))));
    expect(await (await GET(request())).json()).toEqual({
      solvedIds: [], attemptedIds: ["123A1"], passedPracticeIds: ["123A1"], officialHistoryAvailable: false
    });
  });
});
