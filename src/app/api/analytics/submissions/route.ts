import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db/prisma";
import { fetchOfficialSubmissions } from "@/lib/api/official-submissions";
import type { PracticeSubmission, SubmissionHistoryResponse } from "@/types";

export async function GET(request: NextRequest) {
    const handle = request.nextUrl.searchParams.get("handle");
    if (!handle) {
        return NextResponse.json({ error: "Handle required" }, { status: 400 });
    }

    try {
        const official = await fetchOfficialSubmissions(handle);
        const user = await prisma.user.findUnique({ where: { handle } });
        const localSubmissions = user ? await prisma.submission.findMany({
            where: { userId: user.id },
            orderBy: { createdAt: "desc" }
        }) : [];

        // Practice submissions are separate from official judge verdicts.
        const practice: PracticeSubmission[] = localSubmissions.map(sub => {
            const match = sub.problemId.match(/^(\d+)-?([A-Z][A-Z0-9]*)$/i);
            const contestId = match ? Number(match[1]) : undefined;
            const index = match ? match[2].toUpperCase() : sub.problemId;
            return {
                id: `local-${sub.id}`,
                source: "local",
                contestId,
                creationTimeSeconds: Math.floor(sub.createdAt.getTime() / 1000),
                relativeTimeSeconds: 0,
                problem: {
                    contestId,
                    index,
                    name: sub.problemId,
                    type: "PROGRAMMING",
                    rating: sub.rating ?? undefined,
                    tags: sub.tags || []
                },
                author: {
                    contestId,
                    members: [{ handle }],
                    participantType: "PRACTICE",
                    ghost: false
                },
                programmingLanguage: sub.language,
                verdict: sub.verdict,
                testset: "LOCAL_TESTS",
                passedTestCount: sub.testsPassed,
                timeConsumptionMillis: (sub.runtime || 0) * 1000,
                memoryConsumptionBytes: (sub.memory || 0) * 1024
            };
        });

        const result: SubmissionHistoryResponse = {
            officialHistoryAvailable: official !== null,
            submissions: [...practice, ...(official ?? [])].sort((a, b) => b.creationTimeSeconds - a.creationTimeSeconds)
        };
        return NextResponse.json(result);
    } catch (error) {
        console.error("Error fetching combined submissions:", error);
        return NextResponse.json({ error: "Failed to fetch combined submissions" }, { status: 500 });
    }
}
