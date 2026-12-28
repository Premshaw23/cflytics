// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";
import { distinctOfficialSolves } from "@/lib/utils/solves";

const db = vi.hoisted(() => ({
  user: { findUnique: vi.fn() },
  submission: { findMany: vi.fn() }
}));
vi.mock("@/lib/db/prisma", () => ({ default: db }));

const local = { id: "record-1", problemId: "123A1", language: "Python", verdict: "AC", testsPassed: 2, runtime: 0.01, memory: 64, createdAt: new Date("2026-12-01"), tags: ["math"], rating: 1200 };
const official = { id: 5, verdict: "OK", creationTimeSeconds: 100, problem: { contestId: 123, index: "A1", name: "Test", type: "PROGRAMMING", tags: [] } };
const req = () => new NextRequest("http://localhost/api/analytics/submissions?handle=test");
beforeEach(() => {
  db.user.findUnique.mockResolvedValue({ id: "user-1" });
  db.submission.findMany.mockResolvedValue([local]);
});
afterEach(() => vi.unstubAllGlobals());

describe("combined analytics submission history", () => {
  it("keeps local practice and official accepts separate with stable IDs", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "OK", result: [official, { ...official, id: 6 }] }))));
    const response = await GET(req());
    const history = await response.json();
    expect(history.officialHistoryAvailable).toBe(true);
    expect(history.submissions).toHaveLength(3);
    expect(history.submissions.find((s: { source: string }) => s.source === "local")).toMatchObject({ id: "local-record-1", verdict: "AC", problem: { contestId: 123, index: "A1" } });
    expect(distinctOfficialSolves(history.submissions)).toHaveLength(1);
  });
  it("preserves local practice when Codeforces returns FAILED without implying zero official solves", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "FAILED" }))));
    const response = await GET(req());
    const history = await response.json();
    expect(history.officialHistoryAvailable).toBe(false);
    expect(history.submissions).toHaveLength(1);
    expect(history.submissions[0]).toMatchObject({ source: "local", verdict: "AC" });
  });
});
