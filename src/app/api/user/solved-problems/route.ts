import { NextRequest, NextResponse } from "next/server";
import { GET as getProblemStatus } from "../problems-status/route";

// Legacy endpoint: return official solved problems only.
export async function GET(request: NextRequest) {
  const response = await getProblemStatus(request);
  if (!response.ok) return response;
  const result = await response.json();
  if (result.officialHistoryAvailable === false) {
    return NextResponse.json({ error: "Codeforces history unavailable" }, { status: 503 });
  }
  return NextResponse.json({ solvedIds: result.solvedIds });
}
