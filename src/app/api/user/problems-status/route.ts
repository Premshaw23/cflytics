import { NextRequest, NextResponse } from "next/server";
import { getAuthSession } from "@/lib/auth/session";
import prisma from "@/lib/db/prisma";
import { normalizeProblemId } from "@/lib/utils";
import { fetchOfficialSubmissions } from "@/lib/api/official-submissions";
import { distinctOfficialSolves } from "@/lib/utils/solves";

export async function GET(_request: NextRequest) {
  try {
    const session = await getAuthSession();
    if (!session.user) {
      return NextResponse.json({ solvedIds: [], attemptedIds: [], passedPracticeIds: [], officialHistoryAvailable: null });
    }
    const user = await prisma.user.findUnique({
      where: { id: session.user.id }, select: { handle: true }
    });
    if (!user?.handle) {
      return NextResponse.json({ solvedIds: [], attemptedIds: [], passedPracticeIds: [], officialHistoryAvailable: null });
    }

    const [official, local] = await Promise.all([
      fetchOfficialSubmissions(user.handle),
      prisma.submission.findMany({
        where: { userId: session.user.id }, select: { problemId: true, verdict: true }
      })
    ]);
    const solvedIds = new Set(distinctOfficialSolves(official ?? [])
      .filter(s => s.problem.contestId !== undefined)
      .map(s => normalizeProblemId(`${s.problem.contestId}${s.problem.index}`)));
    const attemptedIds = new Set(local.map(s => normalizeProblemId(s.problemId)));
    const passedPracticeIds = new Set(local.filter(s => s.verdict === "AC" || s.verdict === "OK").map(s => normalizeProblemId(s.problemId)));
    for (const sub of official ?? []) {
      if (sub.problem.contestId !== undefined) {
        attemptedIds.add(normalizeProblemId(`${sub.problem.contestId}${sub.problem.index}`));
      }
    }
    return NextResponse.json({
      solvedIds: [...solvedIds],
      attemptedIds: [...attemptedIds].filter(id => !solvedIds.has(id)),
      passedPracticeIds: [...passedPracticeIds],
      officialHistoryAvailable: official !== null
    });
  } catch (error) {
    console.error("API Error (problems-status):", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
